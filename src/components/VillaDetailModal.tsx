import React, { useState } from 'react';
import { X, Check, Maximize2, Users, Bed, MessageCircle, ArrowRight } from 'lucide-react';
import { useAura } from '../context/AuraContext';

export const VillaDetailModal: React.FC = () => {
  const { selectedVilla, setSelectedVilla, lang, setBookingOpen, setTargetVillaId, buildWhatsAppUrl } = useAura();
  const [activePhoto, setActivePhoto] = useState<number>(0);

  if (!selectedVilla) return null;

  const handleBookNow = () => {
    setTargetVillaId(selectedVilla.id);
    setSelectedVilla(null);
    setBookingOpen(true);
  };

  const handleWhatsAppInquiry = () => {
    const text =
      lang === 'es'
        ? `Hola AURA Concierge, deseo consultar disponibilidad y tarifa privada para "${selectedVilla.name.es}".`
        : `Hello AURA Concierge, looking for private rates and availability for "${selectedVilla.name.en}".`;
    window.open(buildWhatsAppUrl(text), '_blank');
  };

  const allPhotos = [selectedVilla.heroImage, ...selectedVilla.gallery];

  return (
    <div
      role="dialog"
      aria-modal="true"
      className="fixed inset-0 z-[100] bg-black/80 backdrop-blur-md flex items-center justify-center p-3 sm:p-6 lg:p-10 animate-in fade-in duration-300"
      onClick={() => setSelectedVilla(null)}
    >
      <div
        className="relative w-full max-w-4xl max-h-[92vh] bg-[#121316] text-[#F5F2EB] rounded-2xl border border-white/15 shadow-2xl overflow-y-auto no-scrollbar flex flex-col justify-between"
        onClick={(e) => e.stopPropagation()}
      >
        {/* CLOSE BUTTON */}
        <button
          type="button"
          onClick={() => setSelectedVilla(null)}
          aria-label="Cerrar detalle"
          className="absolute top-4 right-4 z-20 p-2 rounded-full bg-black/60 hover:bg-black/90 text-white/80 hover:text-white border border-white/20 transition-all cursor-pointer"
        >
          <X className="w-4 h-4" />
        </button>

        {/* TOP PHOTO CAROUSEL */}
        <div className="relative aspect-[16/9] sm:aspect-[21/9] w-full bg-black/60 overflow-hidden">
          <img
            src={allPhotos[activePhoto]}
            alt={selectedVilla.name[lang]}
            className="w-full h-full object-cover transition-all duration-700"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#121316] via-transparent to-black/30" />

          {/* Thumbnail Bar */}
          <div className="absolute bottom-3 left-4 right-4 flex items-center gap-2 overflow-x-auto no-scrollbar">
            {allPhotos.map((photo, idx) => (
              <button
                key={idx}
                type="button"
                onClick={() => setActivePhoto(idx)}
                className={`relative w-14 h-9 rounded-md overflow-hidden border transition-all cursor-pointer shrink-0 ${
                  activePhoto === idx ? 'border-[#D8CFBC] scale-105 shadow-md' : 'border-white/20 opacity-60 hover:opacity-100'
                }`}
              >
                <img src={photo} alt="thumbnail" className="w-full h-full object-cover" />
              </button>
            ))}
          </div>
        </div>

        {/* MODAL BODY */}
        <div className="p-5 sm:p-7 space-y-6">
          {/* TITLE & META */}
          <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-3 border-b border-white/10 pb-4">
            <div>
              <div className="flex items-center gap-3 text-[9px] uppercase tracking-widest text-[#D8CFBC] mb-1.5 font-semibold">
                <span className="flex items-center gap-1">
                  <Maximize2 className="w-3 h-3" />
                  {selectedVilla.areaSqM} m²
                </span>
                <span>&middot;</span>
                <span className="flex items-center gap-1">
                  <Users className="w-3 h-3" />
                  {selectedVilla.guestsMax} {lang === 'es' ? 'Huéspedes' : 'Guests'}
                </span>
                <span>&middot;</span>
                <span className="flex items-center gap-1">
                  <Bed className="w-3 h-3" />
                  {selectedVilla.bedrooms} {lang === 'es' ? 'Dormitorio(s)' : 'Bedroom(s)'}
                </span>
              </div>
              <h2 className="font-editorial text-2xl sm:text-3xl font-light text-[#F5F2EB]">
                {selectedVilla.name[lang]}
              </h2>
            </div>

            <div className="text-left sm:text-right shrink-0">
              <span className="block text-[8px] uppercase tracking-widest text-[#D8CFBC]/60 font-semibold">
                {lang === 'es' ? 'Tarifa por Noche' : 'Nightly Rate'}
              </span>
              <span className="font-editorial text-2xl sm:text-3xl font-light text-[#F5F2EB]">
                ${selectedVilla.nightlyRateUsd}{' '}
                <span className="text-xs font-sans text-[#D8CFBC]/60">USD</span>
              </span>
            </div>
          </div>

          {/* POETIC DESCRIPTION */}
          <p className="text-xs sm:text-[13px] text-[#EAE5D9]/85 font-light leading-relaxed max-w-3xl">
            {selectedVilla.description[lang]}
          </p>

          {/* TWO COLUMNS: AMENITIES & INCLUSIONS */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-2">
            {/* Features */}
            <div className="space-y-3">
              <h4 className="text-[9px] uppercase tracking-[0.25em] text-[#D8CFBC] font-semibold">
                {lang === 'es' ? 'Arquitectura & Equipamiento' : 'Architectural Specs'}
              </h4>
              <ul className="space-y-2 text-xs text-[#EAE5D9]/80 font-light">
                {selectedVilla.features[lang].map((f, i) => (
                  <li key={i} className="flex items-start gap-2">
                    <Check className="w-3 h-3 text-[#B87333] shrink-0 mt-0.5" />
                    <span>{f}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Inclusions */}
            <div className="space-y-3">
              <h4 className="text-[9px] uppercase tracking-[0.25em] text-[#D8CFBC] font-semibold">
                {lang === 'es' ? 'Servicios Exclusivos Incluidos' : 'Curated Inclusions'}
              </h4>
              <ul className="space-y-2 text-xs text-[#EAE5D9]/80 font-light">
                {selectedVilla.highlights[lang].map((h, i) => (
                  <li key={i} className="flex items-start gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#B87333] shrink-0 mt-1.5" />
                    <span>{h}</span>
                  </li>
                ))}
              </ul>
              <div className="p-3 rounded-lg bg-white/[0.03] border border-white/10 text-[11px] text-[#D8CFBC]/90 font-light italic mt-3">
                &ldquo;{selectedVilla.floorplanNote[lang]}&rdquo;
              </div>
            </div>
          </div>

          {/* FOOTER ACTIONS */}
          <div className="pt-4 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-3">
            <button
              type="button"
              onClick={handleWhatsAppInquiry}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-1.5 px-5 py-2.5 rounded-lg border border-white/20 hover:border-white text-[10px] uppercase tracking-widest font-semibold transition-colors cursor-pointer"
            >
              <MessageCircle className="w-3.5 h-3.5 text-emerald-400" />
              <span>{lang === 'es' ? 'Consultar WhatsApp' : 'Inquire on WhatsApp'}</span>
            </button>

            <button
              type="button"
              onClick={handleBookNow}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-1.5 px-6 py-2.5 rounded-lg bg-[#F5F2EB] hover:bg-[#D8CFBC] text-[#121316] text-[10px] uppercase tracking-[0.2em] font-bold transition-all cursor-pointer shadow-md"
            >
              <span>{lang === 'es' ? 'Reservar Esta Villa' : 'Reserve Villa'}</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
