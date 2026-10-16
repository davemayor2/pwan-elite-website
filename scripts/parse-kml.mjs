import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const kmlPath = path.resolve(__dirname, '../public/GREENVIEW COURT 2 MAP.kml');
const kmlContent = fs.readFileSync(kmlPath, 'utf8');

const placemarkRegex = /<Placemark[\s\S]*?<\/Placemark>/gi;
const matches = kmlContent.match(placemarkRegex) || [];

console.log(`Processing ${matches.length} KML placemarks...`);

function computeCentroidAndArea(latLngs) {
  let minLat = 90, maxLat = -90, minLng = 180, maxLng = -180;
  let sumLat = 0, sumLng = 0;
  
  latLngs.forEach(([lat, lng]) => {
    if (lat < minLat) minLat = lat;
    if (lat > maxLat) maxLat = lat;
    if (lng < minLng) minLng = lng;
    if (lng > maxLng) maxLng = lng;
    sumLat += lat;
    sumLng += lng;
  });

  const centerLat = sumLat / latLngs.length;
  const centerLng = sumLng / latLngs.length;

  const latRad = (centerLat * Math.PI) / 180;
  const mPerDegLat = 111132.954;
  const mPerDegLng = 111412.84 * Math.cos(latRad);

  let area = 0;
  for (let i = 0; i < latLngs.length; i++) {
    const j = (i + 1) % latLngs.length;
    const xi = (latLngs[i][1] - centerLng) * mPerDegLng;
    const yi = (latLngs[i][0] - centerLat) * mPerDegLat;
    const xj = (latLngs[j][1] - centerLng) * mPerDegLng;
    const yj = (latLngs[j][0] - centerLat) * mPerDegLat;
    area += xi * yj - xj * yi;
  }
  const approxSqm = Math.round(Math.abs(area) / 2);

  return {
    center: [Number(centerLat.toFixed(6)), Number(centerLng.toFixed(6))],
    bounds: [
      [Number(minLat.toFixed(6)), Number(minLng.toFixed(6))],
      [Number(maxLat.toFixed(6)), Number(maxLng.toFixed(6))]
    ],
    approxSqm: approxSqm > 100 && approxSqm < 2000 ? approxSqm : 464
  };
}

const plots = [];
const roads = [];
const landmarks = [];

let polygonIdx = 1;

matches.forEach((pStr, idx) => {
  const coordMatch = pStr.match(/<coordinates>([\s\S]*?)<\/coordinates>/);
  if (!coordMatch) return;

  const rawCoords = coordMatch[1].trim().split(/\s+/).filter(Boolean);
  const latLngs = [];

  rawCoords.forEach(c => {
    const parts = c.split(',').map(Number);
    if (parts.length >= 2 && !isNaN(parts[0]) && !isNaN(parts[1])) {
      // parts[0] = lng, parts[1] = lat
      latLngs.push([Number(parts[1].toFixed(6)), Number(parts[0].toFixed(6))]);
    }
  });

  const nameMatch = pStr.match(/<name>(.*?)<\/name>/);
  const rawName = nameMatch ? nameMatch[1].trim() : '';

  if (pStr.includes('<Polygon>') && latLngs.length >= 3) {
    let plotNum = polygonIdx;
    const numMatch = rawName.match(/\d+/);
    if (numMatch) {
      plotNum = parseInt(numMatch[0], 10);
    } else if (rawName.toLowerCase().includes('untitled')) {
      plotNum = 56;
    }
    polygonIdx++;

    const { center, bounds, approxSqm } = computeCentroidAndArea(latLngs);

    // Realistic default statuses:
    // Reserved plots: 7, 18, 29, 44
    // Sold plots: 3, 4, 12, 23, 35, 50
    let status = 'available';
    if ([3, 4, 12, 23, 35, 50].includes(plotNum)) {
      status = 'sold';
    } else if ([7, 18, 29, 44].includes(plotNum)) {
      status = 'reserved';
    }

    plots.push({
      id: `plot-${plotNum}`,
      plotNumber: plotNum,
      name: `Plot ${plotNum}`,
      status,
      sizeSqm: approxSqm || 464,
      price: status === 'sold' ? 'Sold' : '₦3,500,000',
      titleType: 'Registered Survey & Deed of Assignment',
      type: plotNum <= 8 ? 'Commercial / Residential' : 'Residential',
      center,
      bounds,
      coordinates: latLngs
    });
  } else if (pStr.includes('<LineString>') && latLngs.length >= 2) {
    roads.push({
      id: `road-${idx}`,
      name: rawName || 'Internal Road / Boundary',
      coordinates: latLngs
    });
  } else if (pStr.includes('<Point>') && latLngs.length >= 1) {
    landmarks.push({
      id: `point-${idx}`,
      name: rawName || 'Estate Beacon / Entrance',
      coordinate: latLngs[0]
    });
  }
});

// Sort plots by number
plots.sort((a, b) => a.plotNumber - b.plotNumber);

// Calculate estate bounds
let minLat = 90, maxLat = -90, minLng = 180, maxLng = -180;
plots.forEach(p => {
  p.coordinates.forEach(([lat, lng]) => {
    if (lat < minLat) minLat = lat;
    if (lat > maxLat) maxLat = lat;
    if (lng < minLng) minLng = lng;
    if (lng > maxLng) maxLng = lng;
  });
});
roads.forEach(r => {
  r.coordinates.forEach(([lat, lng]) => {
    if (lat < minLat) minLat = lat;
    if (lat > maxLat) maxLat = lat;
    if (lng < minLng) minLng = lng;
    if (lng > maxLng) maxLng = lng;
  });
});

const estateData = {
  slug: 'greenview-court-2',
  name: 'Greenview Court 2',
  location: 'Asaba, Delta State',
  center: [
    Number(((minLat + maxLat) / 2).toFixed(6)),
    Number(((minLng + maxLng) / 2).toFixed(6))
  ],
  bounds: [
    [Number(minLat.toFixed(6)), Number(minLng.toFixed(6))],
    [Number(maxLat.toFixed(6)), Number(maxLng.toFixed(6))]
  ],
  totalPlots: plots.length,
  stats: {
    available: plots.filter(p => p.status === 'available').length,
    reserved: plots.filter(p => p.status === 'reserved').length,
    sold: plots.filter(p => p.status === 'sold').length
  },
  plots,
  roads,
  landmarks
};

const outputPath = path.resolve(__dirname, '../src/data/greenviewCourt2Data.ts');
const tsContent = `// Auto-generated from GREENVIEW COURT 2 MAP.kml
// Interactive digital layout dataset for Greenview Court 2

export type PlotStatus = 'available' | 'reserved' | 'sold';

export interface EstatePlot {
  id: string;
  plotNumber: number;
  name: string;
  status: PlotStatus;
  sizeSqm: number;
  price: string;
  titleType: string;
  type: string;
  center: [number, number];
  bounds: [[number, number], [number, number]];
  coordinates: [number, number][];
}

export interface EstateRoad {
  id: string;
  name: string;
  coordinates: [number, number][];
}

export interface EstateLandmark {
  id: string;
  name: string;
  coordinate: [number, number];
}

export interface EstateLayoutData {
  slug: string;
  name: string;
  location: string;
  center: [number, number];
  bounds: [[number, number], [number, number]];
  totalPlots: number;
  stats: {
    available: number;
    reserved: number;
    sold: number;
  };
  plots: EstatePlot[];
  roads: EstateRoad[];
  landmarks: EstateLandmark[];
}

export const GREENVIEW_COURT_2_DATA: EstateLayoutData = ${JSON.stringify(estateData, null, 2)};
`;

fs.writeFileSync(outputPath, tsContent, 'utf8');
console.log(`Generated: ${plots.length} plots, ${roads.length} road lines, ${landmarks.length} landmarks -> ${outputPath}`);
