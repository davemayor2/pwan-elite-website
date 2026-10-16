'use client';

import React, { useState, useEffect, Suspense } from 'react';
import dynamic from 'next/dynamic';
import { useSearchParams } from 'next/navigation';
import { GREENVIEW_COURT_2_DATA, EstatePlot, PlotStatus, EstateLayoutData } from '@/data/greenviewCourt2Data';
import MapHeader from '@/components/map/MapHeader';
import PlotDetailDrawer from '@/components/map/PlotDetailDrawer';

// Dynamic import with SSR disabled for Leaflet
const SytemapViewer = dynamic(() => import('@/components/map/SytemapViewer'), {
  ssr: false,
  loading: () => (
    <div className="w-full h-full flex flex-col items-center justify-center bg-slate-950 text-white">
      <div className="w-12 h-12 border-4 border-emerald-500/30 border-t-emerald-500 rounded-full animate-spin mb-4" />
      <p className="text-sm text-slate-400 font-medium">Loading Satellite Layout...</p>
    </div>
  ),
});

interface EstateMapClientProps {
  slug: string;
}

function MapContent({ slug: _slug }: { slug: string }) {
  const searchParams = useSearchParams();
  const agentRefCode = searchParams.get('agentRefCode');
  const plotParam = searchParams.get('plot');

  // Currently supporting greenview-court-2
  const estate: EstateLayoutData = GREENVIEW_COURT_2_DATA;

  const [selectedPlot, setSelectedPlot] = useState<EstatePlot | null>(null);
  const [activeFilter, setActiveFilter] = useState<PlotStatus | 'all'>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [mapType, setMapType] = useState<'satellite' | 'streets'>('satellite');
  const [recenterTrigger, setRecenterTrigger] = useState(0);

  // Auto-select plot from URL parameter if present
  useEffect(() => {
    if (plotParam) {
      const num = parseInt(plotParam, 10);
      const found = estate.plots.find((p) => p.plotNumber === num);
      if (found) {
        setSelectedPlot(found);
      }
    }
  }, [plotParam, estate]);

  return (
    <div className="relative w-screen h-screen overflow-hidden bg-slate-950">
      {/* Top Header Controls */}
      <MapHeader
        estateName={estate.name}
        location={estate.location}
        totalPlots={estate.totalPlots}
        stats={estate.stats}
        activeFilter={activeFilter}
        onFilterChange={setActiveFilter}
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        agentRefCode={agentRefCode}
        mapType={mapType}
        onToggleMapType={() => setMapType((prev) => (prev === 'satellite' ? 'streets' : 'satellite'))}
        onRecenter={() => setRecenterTrigger((t) => t + 1)}
      />

      {/* Main Map Canvas */}
      <div className="w-full h-full">
        <SytemapViewer
          estate={estate}
          selectedPlot={selectedPlot}
          onSelectPlot={setSelectedPlot}
          activeFilter={activeFilter}
          searchQuery={searchQuery}
          mapType={mapType}
          recenterTrigger={recenterTrigger}
        />
      </div>

      {/* Plot Details Drawer / Bottom Sheet */}
      <PlotDetailDrawer
        plot={selectedPlot}
        estateName={estate.name}
        agentRefCode={agentRefCode}
        onClose={() => setSelectedPlot(null)}
      />
    </div>
  );
}

export default function EstateMapClient({ slug }: EstateMapClientProps) {
  return (
    <Suspense
      fallback={
        <div className="w-screen h-screen flex items-center justify-center bg-slate-950 text-white">
          <div className="w-12 h-12 border-4 border-emerald-500/30 border-t-emerald-500 rounded-full animate-spin mb-4" />
        </div>
      }
    >
      <MapContent slug={slug} />
    </Suspense>
  );
}
