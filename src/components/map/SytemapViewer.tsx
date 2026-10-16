'use client';

import React, { useEffect, useRef } from 'react';
import type * as LeafletType from 'leaflet';
import 'leaflet/dist/leaflet.css';
import { EstateLayoutData, EstatePlot, PlotStatus } from '@/data/greenviewCourt2Data';

interface SytemapViewerProps {
  estate: EstateLayoutData;
  selectedPlot: EstatePlot | null;
  onSelectPlot: (plot: EstatePlot | null) => void;
  activeFilter: PlotStatus | 'all';
  searchQuery: string;
  mapType: 'satellite' | 'streets';
  recenterTrigger: number;
}

export default function SytemapViewer({
  estate,
  selectedPlot,
  onSelectPlot,
  activeFilter,
  searchQuery,
  mapType,
  recenterTrigger,
}: SytemapViewerProps) {
  const mapContainerRef = useRef<HTMLDivElement>(null);
  const mapInstanceRef = useRef<LeafletType.Map | null>(null);
  const layersRef = useRef<{
    tileLayer: LeafletType.TileLayer | null;
    plotsLayer: LeafletType.LayerGroup | null;
    labelsLayer: LeafletType.LayerGroup | null;
    roadsLayer: LeafletType.LayerGroup | null;
  }>({
    tileLayer: null,
    plotsLayer: null,
    labelsLayer: null,
    roadsLayer: null,
  });

  const polygonMapRef = useRef<Map<string, LeafletType.Polygon>>(new Map());

  // Style generators
  const getPlotStyle = (plot: EstatePlot, isSelected: boolean) => {
    if (isSelected) {
      return {
        color: '#ffffff',
        weight: 3.5,
        fillColor: plot.status === 'available' ? '#10b981' : plot.status === 'reserved' ? '#f59e0b' : '#ef4444',
        fillOpacity: 0.75,
      };
    }

    switch (plot.status) {
      case 'available':
        return {
          color: '#10b981',
          weight: 1.5,
          fillColor: '#10b981',
          fillOpacity: 0.35,
        };
      case 'reserved':
        return {
          color: '#f59e0b',
          weight: 1.5,
          fillColor: '#f59e0b',
          fillOpacity: 0.45,
        };
      case 'sold':
        return {
          color: '#ef4444',
          weight: 1.2,
          fillColor: '#ef4444',
          fillOpacity: 0.55,
        };
    }
  };

  // 1. Initialize Map
  useEffect(() => {
    if (!mapContainerRef.current) return;

    let isMounted = true;

    // Dynamically import Leaflet to avoid SSR window errors
    import('leaflet').then((L) => {
      if (!isMounted || !mapContainerRef.current) return;

      // Clean up previous instance if any
      if (mapInstanceRef.current) {
        mapInstanceRef.current.remove();
      }

      const map = L.map(mapContainerRef.current, {
        center: estate.center,
        zoom: 18,
        minZoom: 14,
        maxZoom: 21,
        zoomControl: false, // will position manually
      });

      // Add Zoom Control at bottom-left
      L.control.zoom({ position: 'bottomleft' }).addTo(map);

      // Fit bounds to estate
      map.fitBounds(estate.bounds, { padding: [50, 50] });

      mapInstanceRef.current = map;

      // Base Tile Layer (Google Satellite Hybrid)
      const satelliteUrl = 'https://mt1.google.com/vt/lyrs=y&x={x}&y={y}&z={z}';
      const tile = L.tileLayer(satelliteUrl, {
        maxZoom: 21,
        maxNativeZoom: 20,
        subdomains: ['mt0', 'mt1', 'mt2', 'mt3'],
        attribution: '&copy; Google Earth Imagery',
      }).addTo(map);

      layersRef.current.tileLayer = tile;

      // Layer groups
      const roadsGroup = L.layerGroup().addTo(map);
      const plotsGroup = L.layerGroup().addTo(map);
      const labelsGroup = L.layerGroup().addTo(map);

      layersRef.current.roadsLayer = roadsGroup;
      layersRef.current.plotsLayer = plotsGroup;
      layersRef.current.labelsLayer = labelsGroup;

      // Render Roads / Internal Boundaries
      if (estate.roads) {
        estate.roads.forEach((road) => {
          L.polyline(road.coordinates, {
            color: '#e2e8f0',
            weight: 2,
            opacity: 0.7,
            dashArray: '3, 4',
          }).addTo(roadsGroup);
        });
      }

      // Render Landmarks / Entrance
      if (estate.landmarks) {
        estate.landmarks.forEach((lm) => {
          const icon = L.divIcon({
            className: 'landmark-marker',
            html: `<div class="bg-amber-500 text-slate-950 text-[10px] font-bold px-1.5 py-0.5 rounded shadow-lg border border-white">📍 Gate</div>`,
            iconSize: [40, 20],
            iconAnchor: [20, 10],
          });
          L.marker(lm.coordinate, { icon }).addTo(roadsGroup);
        });
      }
    });

    return () => {
      isMounted = false;
      if (mapInstanceRef.current) {
        mapInstanceRef.current.remove();
        mapInstanceRef.current = null;
      }
    };
  }, [estate]);

  // 2. Switch Map Type (Satellite vs Streets)
  useEffect(() => {
    if (!mapInstanceRef.current || !layersRef.current.tileLayer) return;

    import('leaflet').then((L) => {
      if (!mapInstanceRef.current) return;

      if (layersRef.current.tileLayer) {
        mapInstanceRef.current.removeLayer(layersRef.current.tileLayer);
      }

      let newTile: LeafletType.TileLayer;
      if (mapType === 'satellite') {
        newTile = L.tileLayer('https://mt1.google.com/vt/lyrs=y&x={x}&y={y}&z={z}', {
          maxZoom: 21,
          maxNativeZoom: 20,
          subdomains: ['mt0', 'mt1', 'mt2', 'mt3'],
          attribution: '&copy; Google Earth Imagery',
        });
      } else {
        newTile = L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
          maxZoom: 19,
          attribution: '&copy; OpenStreetMap contributors',
        });
      }

      newTile.addTo(mapInstanceRef.current);
      layersRef.current.tileLayer = newTile;
    });
  }, [mapType]);

  // 3. Render and Update Plots according to filter and selection
  useEffect(() => {
    if (!mapInstanceRef.current || !layersRef.current.plotsLayer || !layersRef.current.labelsLayer) return;

    import('leaflet').then((L) => {
      const plotsGroup = layersRef.current.plotsLayer;
      const labelsGroup = layersRef.current.labelsLayer;
      if (!plotsGroup || !labelsGroup) return;

      plotsGroup.clearLayers();
      labelsGroup.clearLayers();
      polygonMapRef.current.clear();

      estate.plots.forEach((plot) => {
        // Apply filter
        const isVisible = activeFilter === 'all' || plot.status === activeFilter;
        if (!isVisible) return;

        const isSelected = selectedPlot?.id === plot.id;
        const style = getPlotStyle(plot, isSelected);

        const polygon = L.polygon(plot.coordinates, style);

        // Tooltip on hover
        polygon.bindTooltip(
          `<strong>${plot.name}</strong> • ${plot.sizeSqm} SQM<br/><span style="text-transform: capitalize; color: ${
            plot.status === 'available' ? '#10b981' : plot.status === 'reserved' ? '#f59e0b' : '#ef4444'
          }">${plot.status}</span> • ${plot.price}`,
          { sticky: true, className: 'custom-map-tooltip' }
        );

        // Hover events
        polygon.on('mouseover', () => {
          if (selectedPlot?.id !== plot.id) {
            polygon.setStyle({
              weight: 2.5,
              color: '#ffffff',
              fillOpacity: 0.65,
            });
          }
        });

        polygon.on('mouseout', () => {
          if (selectedPlot?.id !== plot.id) {
            polygon.setStyle(getPlotStyle(plot, false));
          }
        });

        // Click event
        polygon.on('click', () => {
          onSelectPlot(plot);
        });

        polygon.addTo(plotsGroup);
        polygonMapRef.current.set(plot.id, polygon);

        // Add Number Label Marker
        const labelHtml = `
          <div class="plot-number-badge ${isSelected ? 'selected' : plot.status}">
            ${plot.plotNumber}
          </div>
        `;
        const labelIcon = L.divIcon({
          className: 'custom-plot-label',
          html: labelHtml,
          iconSize: [24, 24],
          iconAnchor: [12, 12],
        });

        const labelMarker = L.marker(plot.center, {
          icon: labelIcon,
          interactive: true,
        });

        labelMarker.on('click', () => {
          onSelectPlot(plot);
        });

        labelMarker.addTo(labelsGroup);
      });
    });
  }, [estate, activeFilter, selectedPlot, onSelectPlot]);

  // 4. Handle Search Query Pan-to
  useEffect(() => {
    if (!searchQuery.trim() || !mapInstanceRef.current) return;

    const queryNum = searchQuery.replace(/\D/g, '');
    if (!queryNum) return;

    const matchedPlot = estate.plots.find(
      (p) => p.plotNumber === parseInt(queryNum, 10)
    );

    if (matchedPlot) {
      onSelectPlot(matchedPlot);
      mapInstanceRef.current.flyTo(matchedPlot.center, 19, {
        duration: 1,
      });
    }
  }, [searchQuery, estate, onSelectPlot]);

  // 5. Handle Recenter Trigger
  useEffect(() => {
    if (recenterTrigger === 0 || !mapInstanceRef.current) return;
    mapInstanceRef.current.fitBounds(estate.bounds, { padding: [50, 50] });
  }, [recenterTrigger, estate]);

  // 6. Fly to plot when selected from external (e.g. URL param)
  useEffect(() => {
    if (!selectedPlot || !mapInstanceRef.current) return;
    mapInstanceRef.current.flyTo(selectedPlot.center, 19, {
      duration: 1,
    });
  }, [selectedPlot]);

  return (
    <div className="relative w-full h-full">
      <div ref={mapContainerRef} className="w-full h-full z-0 outline-none" />

      <style jsx global>{`
        .custom-map-tooltip {
          background-color: rgba(15, 23, 42, 0.92) !important;
          border: 1px solid rgba(51, 65, 85, 0.8) !important;
          color: #f8fafc !important;
          font-family: inherit !important;
          font-size: 11px !important;
          border-radius: 8px !important;
          box-shadow: 0 10px 25px -5px rgba(0, 0, 0, 0.5) !important;
          padding: 6px 10px !important;
        }
        .custom-map-tooltip::before {
          border-top-color: rgba(15, 23, 42, 0.92) !important;
        }
        .custom-plot-label {
          background: transparent;
          border: none;
        }
        .plot-number-badge {
          display: flex;
          align-items: center;
          justify-content: center;
          width: 22px;
          height: 22px;
          border-radius: 50%;
          font-size: 10px;
          font-weight: 800;
          color: #ffffff;
          box-shadow: 0 2px 5px rgba(0, 0, 0, 0.5);
          cursor: pointer;
          transition: transform 0.2s ease;
        }
        .plot-number-badge:hover {
          transform: scale(1.25);
        }
        .plot-number-badge.available {
          background-color: rgba(16, 185, 129, 0.9);
          border: 1px solid #ffffff;
        }
        .plot-number-badge.reserved {
          background-color: rgba(245, 158, 11, 0.95);
          border: 1px solid #ffffff;
        }
        .plot-number-badge.sold {
          background-color: rgba(239, 68, 68, 0.9);
          border: 1px solid #ffffff;
        }
        .plot-number-badge.selected {
          background-color: #3b82f6;
          border: 2px solid #ffffff;
          transform: scale(1.3);
          box-shadow: 0 0 12px #3b82f6;
        }
        .leaflet-container {
          background-color: #0b1120 !important;
          font-family: inherit;
        }
      `}</style>
    </div>
  );
}
