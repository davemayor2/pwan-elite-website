'use client';

import React, { useState } from 'react';
import { EstatePlot } from '@/data/greenviewCourt2Data';
import ReservationModal from './ReservationModal';

interface PlotDetailDrawerProps {
  plot: EstatePlot | null;
  estateName: string;
  agentRefCode?: string | null;
  onClose: () => void;
}

export default function PlotDetailDrawer({
  plot,
  estateName,
  agentRefCode,
  onClose,
}: PlotDetailDrawerProps) {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [copied, setCopied] = useState(false);

  if (!plot) return null;

  const isAvailable = plot.status === 'available';
  const isSold = plot.status === 'sold';

  const statusConfig = {
    available: {
      label: 'Available',
      badgeClass: 'bg-emerald-500/20 text-emerald-400 border-emerald-500/40',
      dotClass: 'bg-emerald-400',
    },
    reserved: {
      label: 'Reserved',
      badgeClass: 'bg-amber-500/20 text-amber-400 border-amber-500/40',
      dotClass: 'bg-amber-400',
    },
    sold: {
      label: 'Sold Out',
      badgeClass: 'bg-rose-500/20 text-rose-400 border-rose-500/40',
      dotClass: 'bg-rose-400',
    },
  }[plot.status];

  // Direct WhatsApp Enquiry
  const handleWhatsAppEnquiry = () => {
    const phoneNumber = '2348177500018';
    let text = `Hello EliteHub Properties, I am interested in ${plot.name} (${plot.sizeSqm} SQM) at ${estateName}.\n`;
    text += `Status: ${statusConfig.label}\n`;
    text += `Price: ${plot.price}\n`;
    if (agentRefCode) {
      text += `Referred by Agent/Consultant: ${agentRefCode}\n`;
    }
    text += `Please share more details on inspection and documentation.`;

    const url = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(text)}`;
    window.open(url, '_blank');
  };

  // Copy Plot Link with Agent Ref
  const handleSharePlot = () => {
    if (typeof window === 'undefined') return;
    const url = new URL(window.location.href);
    url.searchParams.set('plot', plot.plotNumber.toString());
    if (agentRefCode) {
      url.searchParams.set('agentRefCode', agentRefCode);
    }
    navigator.clipboard.writeText(url.toString());
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  return (
    <>
      <div className="absolute bottom-4 left-4 right-4 md:left-auto md:right-6 md:top-24 md:bottom-auto z-[1000] w-auto md:w-96 max-h-[85vh] overflow-y-auto bg-slate-900/95 backdrop-blur-md border border-slate-700/80 rounded-2xl shadow-2xl p-5 text-white transition-all duration-300">
        {/* Header with Close */}
        <div className="flex items-start justify-between pb-3 border-b border-slate-800">
          <div>
            <span className="text-xs font-semibold text-emerald-400 uppercase tracking-wider block">
              {estateName}
            </span>
            <h2 className="text-2xl font-black text-white tracking-tight flex items-center gap-2 mt-0.5">
              {plot.name}
            </h2>
          </div>
          <button
            onClick={onClose}
            className="text-slate-400 hover:text-white p-1.5 rounded-lg hover:bg-slate-800 transition"
            aria-label="Close details"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        {/* Status & Price Banner */}
        <div className="mt-4 flex items-center justify-between bg-slate-800/80 rounded-xl p-3 border border-slate-700/60">
          <div>
            <span className="text-[11px] text-slate-400 uppercase font-medium block">Status</span>
            <div className="flex items-center gap-2 mt-0.5">
              <span className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-semibold border ${statusConfig.badgeClass}`}>
                <span className={`w-2 h-2 rounded-full ${statusConfig.dotClass} animate-pulse`} />
                {statusConfig.label}
              </span>
            </div>
          </div>
          <div className="text-right">
            <span className="text-[11px] text-slate-400 uppercase font-medium block">Price</span>
            <span className="text-lg font-bold text-amber-400">{plot.price}</span>
          </div>
        </div>

        {/* Plot Specs */}
        <div className="mt-4 grid grid-cols-2 gap-2 text-xs">
          <div className="bg-slate-800/50 p-2.5 rounded-lg border border-slate-800">
            <span className="text-slate-400 block">Dimension / Size</span>
            <span className="font-semibold text-white text-sm">{plot.sizeSqm} SQM</span>
          </div>
          <div className="bg-slate-800/50 p-2.5 rounded-lg border border-slate-800">
            <span className="text-slate-400 block">Property Type</span>
            <span className="font-semibold text-white text-sm">{plot.type}</span>
          </div>
          <div className="col-span-2 bg-slate-800/50 p-2.5 rounded-lg border border-slate-800">
            <span className="text-slate-400 block">Title Document</span>
            <span className="font-semibold text-slate-200">{plot.titleType}</span>
          </div>
        </div>

        {/* Agent Referral Tag */}
        {agentRefCode && (
          <div className="mt-3 p-2.5 bg-amber-950/40 border border-amber-700/40 rounded-xl text-xs text-amber-200/90 flex items-center justify-between">
            <div className="flex items-center gap-1.5">
              <svg className="w-4 h-4 text-amber-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
              </svg>
              <span>Referred by Agent:</span>
            </div>
            <span className="font-mono font-bold text-white bg-amber-900/60 px-2 py-0.5 rounded border border-amber-600/30">
              {agentRefCode}
            </span>
          </div>
        )}

        {/* Action Buttons */}
        <div className="mt-5 space-y-2">
          {isAvailable && (
            <button
              onClick={() => setIsModalOpen(true)}
              className="w-full py-3 px-4 bg-emerald-600 hover:bg-emerald-500 text-white font-bold rounded-xl transition duration-200 shadow-lg shadow-emerald-950/50 flex items-center justify-center gap-2 text-sm"
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              <span>Reserve {plot.name}</span>
            </button>
          )}

          <button
            onClick={handleWhatsAppEnquiry}
            className="w-full py-2.5 px-4 bg-[#25D366] hover:bg-[#20BA5A] text-white font-semibold rounded-xl transition duration-200 flex items-center justify-center gap-2 text-sm shadow-md"
          >
            <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
              <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946.003-6.556 5.338-11.891 11.893-11.891 3.181.001 6.167 1.24 8.413 3.488 2.245 2.248 3.481 5.236 3.48 8.414-.003 6.557-5.338 11.892-11.893 11.892-1.99-.001-3.951-.5-5.688-1.448l-6.305 1.654zm6.597-3.807c1.676.995 3.276 1.591 5.392 1.592 5.448 0 9.886-4.434 9.889-9.885.002-5.462-4.415-9.89-9.881-9.892-5.452 0-9.887 4.434-9.889 9.884-.001 2.225.651 3.891 1.746 5.634l-.999 3.648 3.742-.981zm11.387-5.464c-.074-.124-.272-.198-.57-.347-.297-.149-1.758-.868-2.031-.967-.272-.099-.47-.149-.669.149-.198.297-.768.967-.941 1.165-.173.198-.347.223-.644.074-.297-.149-1.255-.462-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.297-.347.446-.521.151-.172.2-.296.3-.495.099-.198.05-.372-.025-.521-.075-.148-.669-1.611-.916-2.206-.242-.579-.487-.501-.669-.51l-.57-.01c-.198 0-.52.074-.792.372s-1.04 1.016-1.04 2.479 1.065 2.876 1.213 3.074c.149.198 2.095 3.2 5.076 4.487.709.306 1.263.489 1.694.626.712.226 1.36.194 1.872.118.571-.085 1.758-.719 2.006-1.413.248-.695.248-1.29.173-1.414z" />
            </svg>
            <span>{isSold ? 'Enquire on Other Plots' : 'Chat with Agent on WhatsApp'}</span>
          </button>

          <button
            onClick={handleSharePlot}
            className="w-full py-2 px-4 bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white rounded-xl transition text-xs font-medium flex items-center justify-center gap-1.5"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8.684 13.342C8.886 12.938 9 12.482 9 12c0-.482-.114-.938-.316-1.342m0 2.684a3 3 0 110-2.684m0 2.684l6.632 3.316m-6.632-6l6.632-3.316m0 0a3 3 0 105.367-2.684 3 3 0 00-5.367 2.684zm0 9.316a3 3 0 105.368 2.684 3 3 0 00-5.368-2.684z" />
            </svg>
            <span>{copied ? '✓ Link with Agent Ref Copied!' : 'Copy & Share Plot Link'}</span>
          </button>
        </div>
      </div>

      <ReservationModal
        isOpen={isModalOpen}
        plot={plot}
        estateName={estateName}
        agentRefCode={agentRefCode}
        onClose={() => setIsModalOpen(false)}
      />
    </>
  );
}
