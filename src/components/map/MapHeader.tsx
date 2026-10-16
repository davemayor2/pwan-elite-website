'use client';

import React from 'react';
import Link from 'next/link';
import { PlotStatus } from '@/data/greenviewCourt2Data';

interface MapHeaderProps {
  estateName: string;
  location: string;
  totalPlots: number;
  stats: {
    available: number;
    reserved: number;
    sold: number;
  };
  activeFilter: PlotStatus | 'all';
  onFilterChange: (status: PlotStatus | 'all') => void;
  searchQuery: string;
  onSearchChange: (q: string) => void;
  agentRefCode?: string | null;
  mapType: 'satellite' | 'streets';
  onToggleMapType: () => void;
  onRecenter: () => void;
}

export default function MapHeader({
  estateName,
  location,
  totalPlots,
  stats,
  activeFilter,
  onFilterChange,
  searchQuery,
  onSearchChange,
  agentRefCode,
  mapType,
  onToggleMapType,
  onRecenter,
}: MapHeaderProps) {
  return (
    <header className="absolute top-3 left-3 right-3 md:top-4 md:left-4 md:right-4 z-[1000] flex flex-col gap-2 pointer-events-none">
      <div className="bg-slate-900/90 backdrop-blur-md border border-slate-700/80 rounded-2xl shadow-2xl p-3 md:px-5 md:py-3.5 flex flex-col md:flex-row md:items-center justify-between gap-3 pointer-events-auto">
        {/* Left: Branding & Back Button */}
        <div className="flex items-center gap-3">
          <Link
            href="/properties"
            className="p-2 rounded-xl bg-slate-800/80 hover:bg-slate-700 text-slate-300 hover:text-white transition flex items-center justify-center shrink-0 border border-slate-700/50"
            title="Back to Properties"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
            </svg>
          </Link>

          <div>
            <div className="flex items-center gap-2">
              <span className="text-[10px] uppercase font-bold tracking-widest px-2 py-0.5 rounded bg-emerald-500/20 text-emerald-400 border border-emerald-500/30">
                Digital Sytemap
              </span>
              {agentRefCode && (
                <span className="text-[10px] font-mono font-semibold px-2 py-0.5 rounded bg-amber-500/20 text-amber-300 border border-amber-500/30">
                  Ref: {agentRefCode}
                </span>
              )}
            </div>
            <h1 className="text-base md:text-lg font-bold text-white tracking-tight flex items-center gap-2">
              {estateName}
              <span className="text-xs font-normal text-slate-400 hidden sm:inline">
                • {location}
              </span>
            </h1>
          </div>
        </div>

        {/* Middle: Search input */}
        <div className="flex items-center gap-2 w-full md:w-auto">
          <div className="relative w-full md:w-52">
            <svg
              className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => onSearchChange(e.target.value)}
              placeholder="Find Plot # (e.g. 15)"
              className="w-full pl-9 pr-3 py-1.5 text-xs md:text-sm bg-slate-800/80 border border-slate-700 rounded-xl text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-emerald-500"
            />
            {searchQuery && (
              <button
                onClick={() => onSearchChange('')}
                className="absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-white text-xs"
              >
                ✕
              </button>
            )}
          </div>

          {/* Map Layer Switcher */}
          <button
            onClick={onToggleMapType}
            className="px-3 py-1.5 bg-slate-800/90 hover:bg-slate-700 text-xs font-medium text-slate-200 rounded-xl border border-slate-700 transition flex items-center gap-1.5 shrink-0"
            title="Toggle Map Style"
          >
            {mapType === 'satellite' ? (
              <>
                <span>🛰️</span>
                <span className="hidden sm:inline">Satellite</span>
              </>
            ) : (
              <>
                <span>🗺️</span>
                <span className="hidden sm:inline">Streets</span>
              </>
            )}
          </button>

          {/* Recenter Button */}
          <button
            onClick={onRecenter}
            className="p-2 bg-slate-800/90 hover:bg-slate-700 text-slate-200 rounded-xl border border-slate-700 transition flex items-center justify-center shrink-0"
            title="Recenter Map"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 8V4m0 0h4M4 4l5 5m11-1V4m0 0h-4m4 0l-5 5M4 16v4m0 0h4m-4 0l5-5m11 5v-4m0 4h-4m4 0l-5-5" />
            </svg>
          </button>
        </div>
      </div>

      {/* Filter Status Pills (Secondary Bar) */}
      <div className="flex items-center gap-1.5 overflow-x-auto py-1 px-1 pointer-events-auto scrollbar-none">
        <button
          onClick={() => onFilterChange('all')}
          className={`px-3 py-1 rounded-full text-xs font-semibold whitespace-nowrap transition backdrop-blur-md border ${
            activeFilter === 'all'
              ? 'bg-slate-100 text-slate-900 border-white shadow-md'
              : 'bg-slate-900/80 text-slate-300 border-slate-700/60 hover:bg-slate-800'
          }`}
        >
          All Plots ({totalPlots})
        </button>
        <button
          onClick={() => onFilterChange('available')}
          className={`px-3 py-1 rounded-full text-xs font-semibold whitespace-nowrap transition backdrop-blur-md border flex items-center gap-1.5 ${
            activeFilter === 'available'
              ? 'bg-emerald-500 text-slate-950 border-emerald-400 font-bold shadow-md'
              : 'bg-slate-900/80 text-emerald-400 border-slate-700/60 hover:bg-emerald-950/40'
          }`}
        >
          <span className="w-2 h-2 rounded-full bg-emerald-400" />
          Available ({stats.available})
        </button>
        <button
          onClick={() => onFilterChange('reserved')}
          className={`px-3 py-1 rounded-full text-xs font-semibold whitespace-nowrap transition backdrop-blur-md border flex items-center gap-1.5 ${
            activeFilter === 'reserved'
              ? 'bg-amber-500 text-slate-950 border-amber-400 font-bold shadow-md'
              : 'bg-slate-900/80 text-amber-400 border-slate-700/60 hover:bg-amber-950/40'
          }`}
        >
          <span className="w-2 h-2 rounded-full bg-amber-400" />
          Reserved ({stats.reserved})
        </button>
        <button
          onClick={() => onFilterChange('sold')}
          className={`px-3 py-1 rounded-full text-xs font-semibold whitespace-nowrap transition backdrop-blur-md border flex items-center gap-1.5 ${
            activeFilter === 'sold'
              ? 'bg-rose-500 text-white border-rose-400 font-bold shadow-md'
              : 'bg-slate-900/80 text-rose-400 border-slate-700/60 hover:bg-rose-950/40'
          }`}
        >
          <span className="w-2 h-2 rounded-full bg-rose-400" />
          Sold ({stats.sold})
        </button>
      </div>
    </header>
  );
}
