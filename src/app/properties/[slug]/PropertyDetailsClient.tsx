'use client';

import { notFound } from 'next/navigation';
import { useState, useEffect, use } from 'react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { getPropertyBySlug, PROPERTY_DETAILS } from '@/data/propertyData';
import PropertyDetails from '@/components/PropertyDetails';
import { motion } from 'framer-motion';
import Image from 'next/image';
import Link from 'next/link';

interface PageProps {
  params: Promise<{ slug: string }>;
}

export default function PropertyDetailsClient({ params }: PageProps) {
  const { slug } = use(params);
  const [isLightboxOpen, setIsLightboxOpen] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const data = getPropertyBySlug(slug);
  if (!data) {
    notFound();
  }
  const property = data as NonNullable<typeof data>;

  // Prevent body scroll when lightbox is open
  useEffect(() => {
    if (isLightboxOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isLightboxOpen]);

  // Close lightbox on Escape key
  useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isLightboxOpen) {
        setIsLightboxOpen(false);
      }
    };
    window.addEventListener('keydown', handleEscape);
    return () => window.removeEventListener('keydown', handleEscape);
  }, [isLightboxOpen]);

  const handleScrollToInquiry = () => {
    const el = document.getElementById('inquiry');
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const flyerImageUrl = property.images[0] ?? property.heroImage;
  const flyerFileName = `${property.slug}-flyer.${flyerImageUrl.split('.').pop() ?? 'jpg'}`;
  const getYouTubeVideoId = (value?: string) => {
    if (!value) return '';
    const input = value.trim();

    // Plain YouTube id fallback
    if (!input.includes('youtube.com') && !input.includes('youtu.be')) return input;

    const parseIdFromUrl = (rawUrl: string): string => {
      try {
        const url = new URL(rawUrl);
        const host = url.hostname.replace('www.', '');

        if (host === 'youtu.be') {
          return url.pathname.replace('/', '').split('?')[0];
        }

        if (host === 'youtube.com' || host === 'm.youtube.com') {
          const vParam = url.searchParams.get('v');
          if (vParam) {
            // Handles malformed values like v=https://youtu.be/VIDEO_ID?si=...
            if (vParam.includes('youtube.com') || vParam.includes('youtu.be')) {
              return parseIdFromUrl(vParam);
            }
            return vParam;
          }

          const pathParts = url.pathname.split('/').filter(Boolean);
          if (pathParts[0] === 'embed' && pathParts[1]) return pathParts[1];
          if (pathParts[0] === 'shorts' && pathParts[1]) return pathParts[1];
        }
      } catch {
        return '';
      }
      return '';
    };

    const parsedId = parseIdFromUrl(input);
    if (parsedId) return parsedId;

    return input.match(/(?:youtube\.com\/.*[?&]v=|youtu\.be\/)([^&?/]+)/)?.[1] ?? '';
  };

  const youtubeVideoId = getYouTubeVideoId(property.videoId);

  const handleFormSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsSubmitting(true);

    const form = e.currentTarget;
    const formData = new FormData(form);

    try {
      const response = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        body: formData,
      });

      if (response.ok) {
        form.reset();
      }
    } catch (error) {
      console.error('Form submission error:', error);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-white">
      <Navbar />

      {/* Hero */}
      <header className="relative min-h-[60vh] flex items-center overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: `url(${property.heroImage})` }}
        ></div>
        <div className="absolute inset-0" style={{ background: 'linear-gradient(0deg, rgba(14,13,83,0.85), rgba(14,13,83,0.6))' }}></div>

        <div className="max-w-7xl mx-auto px-8 sm:px-16 lg:px-24 relative z-10 pt-40 pb-24">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }}>
            <h1 className="text-4xl md:text-6xl font-bold text-white mb-4 font-heading">{property.title}</h1>
            <p className="text-lg md:text-xl text-gray-200 mb-2">{property.location}</p>
            {property.tagline && <p className="text-gray-200 max-w-2xl mb-6">{property.tagline}</p>}
            <div className="flex flex-wrap items-center gap-4">
              <button onClick={handleScrollToInquiry} className="px-8 py-4 bg-primary text-white font-semibold rounded hover:opacity-90 transition">
                Book an Inspection
              </button>
              {property.siteMapUrl && (
                <Link
                  href={property.siteMapUrl}
                  className="px-8 py-4 bg-emerald-600 hover:bg-emerald-500 text-white font-bold transition rounded flex items-center gap-2.5 shadow-xl shadow-emerald-950/40"
                >
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 20l-5.447-2.724A1 1 0 013 16.382V5.618a1 1 0 011.447-.894L9 7m0 13l6-3m-6 3V7m6 10l4.553 2.276A1 1 0 0021 18.382V7.618a1 1 0 00-.553-.894L15 4m0 13V4m0 0L9 7" />
                  </svg>
                  <span>Explore Digital Site Map</span>
                </Link>
              )}
            </div>
          </motion.div>
        </div>
      </header>

      {/* Flyer + Quick Facts side-by-side */}
      <section className="py-12 bg-white">
        <div className="max-w-7xl mx-auto px-8 sm:px-16 lg:px-24">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.6, ease: 'easeOut' }}
            className="grid grid-cols-1 lg:grid-cols-12 gap-6"
          >
            {/* Left: Single flyer image */}
            <div
              className="relative lg:col-span-8 w-full aspect-[16/10] bg-gray-100 flex items-center justify-center cursor-pointer group hover:opacity-90 transition-opacity"
              onClick={() => setIsLightboxOpen(true)}
            >
            <Image
              src={property.images[0]}
              alt="Estate Flyer"
              fill
              priority
              sizes="(max-width: 1024px) 100vw, 66vw"
              className="object-contain"
            />
              <div className="absolute inset-0 flex items-center justify-center bg-black/0 group-hover:bg-black/10 transition-colors">
                <span className="opacity-0 group-hover:opacity-100 text-white text-sm font-semibold bg-black/50 px-4 py-2 rounded">
                  Click to expand
                </span>
              </div>
            </div>

            {/* Right: Quick facts panel */}
            <div className="lg:col-span-4">
              <div className="bg-gray-50 text-secondary p-6 shadow-sm border border-gray-200">
                <h3 className="text-xl font-bold mb-4">Quick Facts</h3>
                <ul className="space-y-3 text-sm">
                  <li><strong>Price:</strong> {property.price}</li>
                  <li><strong>Location:</strong> {property.location}</li>
                  <li><strong>Title:</strong> {property.titleType}</li>
                  <li><strong>Plot Size:</strong> {property.plotSize}</li>
                  <li><strong>Type:</strong> {property.propertyType}</li>
                  <li><strong>Payment Plan:</strong> {property.paymentPlan}</li>
                </ul>
                <div className="mt-6 space-y-3">
                  <a
                    href={flyerImageUrl}
                    download={flyerFileName}
                    className="w-full inline-block px-6 py-3 bg-white border border-secondary text-secondary font-semibold text-center hover:bg-gray-100 transition rounded"
                  >
                    Download Flyer Image
                  </a>
                  {property.siteMapUrl && (
                    <a
                      href={property.siteMapUrl}
                      className="w-full inline-flex items-center justify-center gap-2 px-6 py-3.5 bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-center transition rounded-xl shadow-lg shadow-emerald-900/30 text-sm"
                    >
                      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 20l-5.447-2.724A1 1 0 013 16.382V5.618a1 1 0 011.447-.894L9 7m0 13l6-3m-6 3V7m6 10l4.553 2.276A1 1 0 0021 18.382V7.618a1 1 0 00-.553-.894L15 4m0 13V4m0 0L9 7" />
                      </svg>
                      <span>Explore Interactive Digital Layout</span>
                    </a>
                  )}
                  {property.subscriptionFormUrl && (
                    <a
                      href={property.subscriptionFormUrl}
                      download
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-full inline-block px-6 py-3 bg-primary text-white font-semibold text-center hover:opacity-90 transition rounded"
                    >
                      📄 Download Subscription Form
                    </a>
                  )}
                  {property.brochureUrl && (
                    <a
                      href={property.brochureUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-full inline-block px-6 py-3 bg-secondary text-white font-semibold text-center hover:opacity-90 transition rounded"
                    >
                      📋 Download Brochure
                    </a>
                  )}
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Details - description/video only */}
      <PropertyDetails
        description={property.description}
        facts={{
          price: property.price,
          location: property.location,
          titleType: property.titleType,
          plotSize: property.plotSize,
          propertyType: property.propertyType,
          paymentPlan: property.paymentPlan,
          brochureUrl: property.brochureUrl,
        }}
        showQuickFacts={false}
      />

      {/* Property Video Section */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-8 sm:px-16 lg:px-24">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.6 }}
            className="bg-[#F8F8F8] border border-gray-200 shadow-sm p-6 md:p-8"
          >
            <h2 className="text-3xl md:text-4xl font-bold text-secondary font-heading mb-3">Property Video Tour</h2>

            {property.videos && property.videos.length > 0 ? (
              <div className="space-y-8">
                <p className="text-gray-600 mb-6">
                  Watch or download our official estate video tours below.
                </p>
                <div className={`grid grid-cols-1 ${property.videos.length > 1 ? 'md:grid-cols-2' : ''} gap-6`}>
                  {property.videos.map((videoUrl, idx) => {
                    const videoName = videoUrl.split('/').pop() || '';
                    const downloadText = property.videos!.length > 1
                      ? `Download Estate Video ${idx + 1}`
                      : 'Download Estate Video';
                    return (
                      <div key={videoUrl} className="flex flex-col bg-white border border-gray-200 p-4 shadow-sm rounded-lg">
                        <div className="relative w-full overflow-hidden border border-gray-200 bg-black rounded" style={{ aspectRatio: '16 / 9' }}>
                          <video
                            src={videoUrl}
                            controls
                            preload="metadata"
                            className="w-full h-full object-cover"
                          />
                        </div>
                        <div className="mt-4">
                          <a
                            href={videoUrl}
                            download={videoName}
                            className="w-full inline-flex items-center justify-center gap-2 px-6 py-3 bg-primary text-white font-semibold text-center hover:opacity-90 transition rounded"
                          >
                            📥 {downloadText}
                          </a>
                        </div>
                      </div>
                    );
                  })}
                </div>
                {youtubeVideoId && (
                  <div className="border-t border-gray-200 pt-8 mt-8">
                    <h3 className="text-xl font-semibold text-secondary mb-4">Alternative YouTube Walkthrough</h3>
                    <div className="relative w-full overflow-hidden border border-gray-200 bg-black" style={{ aspectRatio: '16 / 9' }}>
                      <iframe
                        width="100%"
                        height="100%"
                        src={`https://www.youtube.com/embed/${youtubeVideoId}`}
                        title={`${property.title} video tour`}
                        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                        allowFullScreen
                        className="absolute inset-0 border-0"
                      ></iframe>
                    </div>
                  </div>
                )}
              </div>
            ) : (
              <div>
                <p className="text-gray-600 mb-6">
                  Explore this property through our YouTube video walkthrough.
                </p>
                {youtubeVideoId ? (
                  <div className="relative w-full overflow-hidden border border-gray-200 bg-black" style={{ aspectRatio: '16 / 9' }}>
                    <iframe
                      width="100%"
                      height="100%"
                      src={`https://www.youtube.com/embed/${youtubeVideoId}`}
                      title={`${property.title} video tour`}
                      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                      allowFullScreen
                      className="absolute inset-0 border-0"
                    ></iframe>
                  </div>
                ) : (
                  <div className="w-full border border-dashed border-gray-300 bg-white p-8 text-center text-gray-600">
                    Video tour will be available soon.
                  </div>
                )}
              </div>
            )}
          </motion.div>
        </div>
      </section>

      {/* Interactive Digital Sytemap Banner / Section */}
      {property.siteMapUrl && (
        <section className="py-12 bg-white">
          <div className="max-w-7xl mx-auto px-8 sm:px-16 lg:px-24">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.6 }}
              className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-slate-950 via-slate-900 to-emerald-950 border border-emerald-500/30 p-8 sm:p-12 shadow-2xl text-white"
            >
              <div className="relative z-10 max-w-2xl">
                <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-semibold bg-emerald-500/20 text-emerald-400 border border-emerald-500/30 uppercase tracking-wider mb-4">
                  <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                  Live Digital Layout
                </span>
                <h2 className="text-3xl md:text-5xl font-extrabold text-white font-heading tracking-tight mb-4">
                  Interactive Satellite Site Map
                </h2>
                <p className="text-slate-300 text-base md:text-lg mb-8 leading-relaxed">
                  View and inspect the complete demarcated estate layout overlaid in real-time on high-resolution Google Earth satellite imagery. Filter available plots, check dimensions, and reserve your parcel instantly.
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8 text-xs font-medium text-slate-300">
                  <div className="flex items-center gap-2.5 bg-slate-800/60 backdrop-blur-sm p-3 rounded-xl border border-slate-700/60">
                    <span className="text-base">🛰️</span>
                    <span>Google Earth Imagery</span>
                  </div>
                  <div className="flex items-center gap-2.5 bg-slate-800/60 backdrop-blur-sm p-3 rounded-xl border border-slate-700/60">
                    <span className="text-base">🟢</span>
                    <span>Live Plot Availability</span>
                  </div>
                  <div className="flex items-center gap-2.5 bg-slate-800/60 backdrop-blur-sm p-3 rounded-xl border border-slate-700/60">
                    <span className="text-base">📱</span>
                    <span>WhatsApp Reservation</span>
                  </div>
                </div>

                <Link
                  href={property.siteMapUrl}
                  className="inline-flex items-center gap-3 px-8 py-4 bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-black rounded-2xl transition duration-300 shadow-xl shadow-emerald-500/20 text-base group"
                >
                  <span>Launch Interactive Site Map</span>
                  <svg
                    className="w-5 h-5 transition-transform group-hover:translate-x-1"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                  </svg>
                </Link>
              </div>

              {/* Decorative background glow */}
              <div className="absolute -right-20 -bottom-20 w-96 h-96 bg-emerald-500/10 rounded-full blur-3xl pointer-events-none" />
            </motion.div>
          </div>
        </section>
      )}

      {/* Features & Amenities */}
      <section className="py-16 bg-[#F8F8F8]">
        <div className="max-w-7xl mx-auto px-8 sm:px-16 lg:px-24">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-3xl md:text-4xl font-bold text-secondary mb-8 font-heading"
          >
            Estate Features
          </motion.h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {property.amenities.map((amenity) => (
              <motion.div
                key={amenity}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.45 }}
                className="bg-white border border-gray-200 p-5 shadow-sm flex items-center gap-3"
              >
                <span className="text-green-600">✅</span>
                <span className="text-gray-800">{amenity}</span>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Map */}
      {property.mapEmbedUrl && (
        <section className="py-16 bg-white">
          <div className="max-w-7xl mx-auto px-8 sm:px-16 lg:px-24">
            <h2 className="text-3xl md:text-4xl font-bold text-secondary mb-6 font-heading">Find Us Here</h2>
            <div className="w-full h-[420px]">
              <iframe
                src={property.mapEmbedUrl}
                width="100%"
                height="100%"
                loading="lazy"
                className="border-0"
              ></iframe>
            </div>
          </div>
        </section>
      )}

      {/* CTA */}
      <section className="py-16" style={{ backgroundColor: '#0E0D53' }}>
        <div className="max-w-7xl mx-auto px-8 sm:px-16 lg:px-24 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4 font-heading">Interested in This Property?</h2>
          <p className="text-lg text-gray-200 mb-8">Book a free inspection or speak with our sales team today.</p>
          <button onClick={handleScrollToInquiry} className="px-8 py-4 bg-primary text-white font-semibold">
            Book Inspection
          </button>
        </div>
      </section>

      {/* Inquiry / Contact */}
      <section id="inquiry" className="py-16 bg-white">
        <div className="max-w-4xl mx-auto px-8 sm:px-16 lg:px-24">
          <motion.h3
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="text-3xl font-bold text-secondary mb-8 font-heading"
          >
            Schedule an Inspection
          </motion.h3>
          <div className="bg-white border border-gray-200 shadow-sm p-8">
            <form onSubmit={handleFormSubmit} className="space-y-5">
              <input type="hidden" name="access_key" value="58280fc8-b4a5-4717-88ed-db34dac3833a" />
              <input type="hidden" name="form_type" value="Book Inspection" />

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Full Name
                </label>
                <input
                  type="text"
                  name="name"
                  required
                  disabled={isSubmitting}
                  className="w-full bg-gray-50 px-4 py-3 text-gray-900 outline-none border border-gray-200 disabled:opacity-50 disabled:cursor-not-allowed"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Phone Number
                </label>
                <input
                  type="tel"
                  name="phone"
                  required
                  disabled={isSubmitting}
                  className="w-full bg-gray-50 px-4 py-3 text-gray-900 outline-none border border-gray-200 disabled:opacity-50 disabled:cursor-not-allowed"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Property of Interest
                </label>
                <select
                  name="property"
                  required
                  disabled={isSubmitting}
                  className="w-full bg-gray-50 px-4 py-3 text-gray-900 outline-none border border-gray-200 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  <option value="" disabled selected>Select property</option>
                  {Object.values(PROPERTY_DETAILS).map((estate) => (
                    <option key={estate.slug} value={estate.title}>
                      {estate.title}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Preferred Inspection Date
                </label>
                <input
                  type="date"
                  name="date"
                  disabled={isSubmitting}
                  className="w-full bg-gray-50 px-4 py-3 text-gray-900 outline-none border border-gray-200 disabled:opacity-50 disabled:cursor-not-allowed"
                />
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full bg-primary text-white font-semibold py-4 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
              >
                {isSubmitting ? (
                  <>
                    <span>Book Inspection</span>
                    <svg className="animate-spin h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                    </svg>
                  </>
                ) : (
                  'Book Inspection'
                )}
              </button>
            </form>
          </div>
        </div>
      </section>

      <Footer />

      {/* Lightbox Modal */}
      {isLightboxOpen && (
        <div
          className="fixed inset-0 z-50 bg-black/90 flex items-center justify-center p-4"
          onClick={() => setIsLightboxOpen(false)}
        >
          <button
            onClick={() => setIsLightboxOpen(false)}
            className="absolute top-4 right-4 text-white hover:text-gray-300 text-2xl font-bold bg-black/50 rounded-full w-10 h-10 flex items-center justify-center"
            aria-label="Close lightbox"
          >
            ×
          </button>
          <div className="relative w-full h-full max-w-7xl max-h-[90vh] flex items-center justify-center" onClick={(e) => e.stopPropagation()}>
            <Image
              src={property.images[0]}
              alt="Estate Flyer - Expanded View"
              fill
              priority
              sizes="100vw"
              className="object-contain"
            />
          </div>
        </div>
      )}
    </div>
  );
}
