'use client';

import React, { useState } from 'react';
import { EstatePlot } from '@/data/greenviewCourt2Data';

interface ReservationModalProps {
  plot: EstatePlot | null;
  estateName: string;
  agentRefCode?: string | null;
  isOpen: boolean;
  onClose: () => void;
}

export default function ReservationModal({
  plot,
  estateName,
  agentRefCode,
  isOpen,
  onClose,
}: ReservationModalProps) {
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [paymentPlan, setPaymentPlan] = useState('Outright (0-3 Months)');
  const [notes, setNotes] = useState('');
  const [submitted, setSubmitted] = useState(false);

  if (!isOpen || !plot) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  const handleSendToWhatsApp = () => {
    const phoneNumber = '2348177500018';
    let message = `*RESERVATION REQUEST - ${estateName.toUpperCase()}*\n\n`;
    message += `*Plot Details:*\n`;
    message += `• ${plot.name} (${plot.sizeSqm} SQM)\n`;
    message += `• Price: ${plot.price}\n`;
    message += `• Type: ${plot.type}\n\n`;
    message += `*Client Information:*\n`;
    message += `• Name: ${fullName}\n`;
    message += `• Phone: ${phone}\n`;
    message += `• Email: ${email}\n`;
    message += `• Preferred Plan: ${paymentPlan}\n`;
    if (notes) message += `• Note: ${notes}\n`;
    if (agentRefCode) {
      message += `\n*Referred by Realtor/Agent:* ${agentRefCode}\n`;
    }

    const url = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`;
    window.open(url, '_blank');
    onClose();
  };

  return (
    <div className="fixed inset-0 z-[9999] flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm animate-fadeIn">
      <div className="relative w-full max-w-lg bg-slate-900 border border-slate-700/80 rounded-2xl shadow-2xl p-6 md:p-8 text-white max-h-[90vh] overflow-y-auto">
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-slate-400 hover:text-white p-2 rounded-full hover:bg-slate-800 transition"
          aria-label="Close"
        >
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>

        {!submitted ? (
          <div>
            <div className="mb-6">
              <span className="inline-block px-3 py-1 text-xs font-semibold text-emerald-400 bg-emerald-950/70 border border-emerald-800/60 rounded-full uppercase tracking-wider mb-2">
                Plot Reservation
              </span>
              <h3 className="text-2xl font-bold text-white tracking-tight">
                Reserve {plot.name}
              </h3>
              <p className="text-sm text-slate-400 mt-1">
                {estateName} • {plot.sizeSqm} SQM • <span className="text-amber-400 font-semibold">{plot.price}</span>
              </p>
              {agentRefCode && (
                <div className="mt-2 text-xs text-amber-300/90 bg-amber-950/40 border border-amber-800/40 rounded-lg px-3 py-1.5 flex items-center gap-1.5">
                  <span>Realtor Reference:</span>
                  <span className="font-mono font-bold text-white">{agentRefCode}</span>
                </div>
              )}
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-xs font-medium text-slate-300 mb-1">
                  Full Name <span className="text-rose-400">*</span>
                </label>
                <input
                  type="text"
                  required
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  placeholder="e.g. John Okonkwo"
                  className="w-full px-4 py-2.5 bg-slate-800/90 border border-slate-700 rounded-xl text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent text-sm"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-medium text-slate-300 mb-1">
                    Phone / WhatsApp <span className="text-rose-400">*</span>
                  </label>
                  <input
                    type="tel"
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="+234 800 000 0000"
                    className="w-full px-4 py-2.5 bg-slate-800/90 border border-slate-700 rounded-xl text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-slate-300 mb-1">
                    Email Address
                  </label>
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="john@example.com"
                    className="w-full px-4 py-2.5 bg-slate-800/90 border border-slate-700 rounded-xl text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent text-sm"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-medium text-slate-300 mb-1">
                  Payment Plan Preference
                </label>
                <select
                  value={paymentPlan}
                  onChange={(e) => setPaymentPlan(e.target.value)}
                  className="w-full px-4 py-2.5 bg-slate-800/90 border border-slate-700 rounded-xl text-white focus:outline-none focus:ring-2 focus:ring-emerald-500 text-sm"
                >
                  <option value="Outright (0-3 Months)">Outright / 0-3 Months</option>
                  <option value="6 Months Installment">6 Months Installment</option>
                  <option value="12 Months Installment">12 Months Installment</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-medium text-slate-300 mb-1">
                  Additional Notes / Questions
                </label>
                <textarea
                  rows={2}
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="Any special request or inspection date preference..."
                  className="w-full px-4 py-2.5 bg-slate-800/90 border border-slate-700 rounded-xl text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent text-sm resize-none"
                />
              </div>

              <div className="pt-2 flex flex-col gap-2">
                <button
                  type="submit"
                  className="w-full py-3 px-4 bg-emerald-600 hover:bg-emerald-500 text-white font-semibold rounded-xl transition duration-200 shadow-lg shadow-emerald-900/40 flex items-center justify-center gap-2"
                >
                  <span>Proceed to Finalize Reservation</span>
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                  </svg>
                </button>
              </div>
            </form>
          </div>
        ) : (
          <div className="text-center py-4">
            <div className="w-16 h-16 bg-emerald-950/80 border border-emerald-500/40 rounded-full flex items-center justify-center mx-auto mb-4 text-emerald-400">
              <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
              </svg>
            </div>
            <h3 className="text-2xl font-bold text-white mb-2">Reservation Ready!</h3>
            <p className="text-slate-300 text-sm max-w-sm mx-auto mb-6">
              Thank you, <strong className="text-white">{fullName}</strong>. Your reservation request for <strong className="text-white">{plot.name}</strong> at <strong className="text-white">{estateName}</strong> is prepared.
            </p>

            <div className="space-y-3">
              <button
                onClick={handleSendToWhatsApp}
                className="w-full py-3.5 px-4 bg-[#25D366] hover:bg-[#20BA5A] text-white font-bold rounded-xl transition duration-200 shadow-lg shadow-green-950/50 flex items-center justify-center gap-2.5"
              >
                <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24">
                  <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946.003-6.556 5.338-11.891 11.893-11.891 3.181.001 6.167 1.24 8.413 3.488 2.245 2.248 3.481 5.236 3.48 8.414-.003 6.557-5.338 11.892-11.893 11.892-1.99-.001-3.951-.5-5.688-1.448l-6.305 1.654zm6.597-3.807c1.676.995 3.276 1.591 5.392 1.592 5.448 0 9.886-4.434 9.889-9.885.002-5.462-4.415-9.89-9.881-9.892-5.452 0-9.887 4.434-9.889 9.884-.001 2.225.651 3.891 1.746 5.634l-.999 3.648 3.742-.981zm11.387-5.464c-.074-.124-.272-.198-.57-.347-.297-.149-1.758-.868-2.031-.967-.272-.099-.47-.149-.669.149-.198.297-.768.967-.941 1.165-.173.198-.347.223-.644.074-.297-.149-1.255-.462-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.297-.347.446-.521.151-.172.2-.296.3-.495.099-.198.05-.372-.025-.521-.075-.148-.669-1.611-.916-2.206-.242-.579-.487-.501-.669-.51l-.57-.01c-.198 0-.52.074-.792.372s-1.04 1.016-1.04 2.479 1.065 2.876 1.213 3.074c.149.198 2.095 3.2 5.076 4.487.709.306 1.263.489 1.694.626.712.226 1.36.194 1.872.118.571-.085 1.758-.719 2.006-1.413.248-.695.248-1.29.173-1.414z" />
                </svg>
                <span>Instant Confirmation on WhatsApp</span>
              </button>
              <button
                onClick={onClose}
                className="w-full py-2.5 px-4 bg-slate-800 hover:bg-slate-700 text-slate-300 font-medium rounded-xl transition text-sm"
              >
                Close & Return to Map
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
