import React from 'react';
import { useAura } from '../context/AuraContext';
import { Flame, Compass, Wine } from 'lucide-react';

export const GastronomySection: React.FC = () => {
  const { lang, buildWhatsAppUrl } = useAura();

  const handleTableInquiry = () => {
    const text =
      lang === 'es'
        ? 'Hola AURA Concierge, deseo reservar una mesa privada en Fuego & Origen.'
        : 'Hello AURA Concierge, looking to reserve a private dinner at Fuego & Origen.';
    window.open(buildWhatsAppUrl(text), '_blank');
  };

  return (
    <section id="gastronomia" className="py-16 sm:py-24 px-6 sm:px-10 bg-[#F5F2EB] text-[#121316] relative">
      <div className="max-w-6xl mx-auto">
        {/* HEADER */}
        <div className="flex items-center justify-between pb-6 mb-12 sm:mb-16 border-b border-[#121316]/10 text-xs uppercase tracking-[0.25em] text-[#121316]/60 font-medium">
          <span>03 / {lang === 'es' ? 'La Mesa' : 'The Culinary Residency'}</span>
          <span>FUEGO & ORIGEN</span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* LEFT: 2 TIER VISUAL SPREAD (6 cols) */}
          <div className="lg:col-span-6 grid grid-cols-2 gap-4 sm:gap-6">
            <div className="aspect-[3/4] rounded-2xl overflow-hidden shadow-xl mt-8">
              <img
                src="https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=1000&q=85"
                alt="Brasas y gastronomía"
                className="w-full h-full object-cover transition-transform duration-700 hover:scale-105"
              />
            </div>
            <div className="aspect-[3/4] rounded-2xl overflow-hidden shadow-xl">
              <img
                src="https://images.unsplash.com/photo-1555396273-367ea4eb4db5?auto=format&fit=crop&w=1000&q=85"
                alt="Mesa sensorial de mar"
                className="w-full h-full object-cover transition-transform duration-700 hover:scale-105"
              />
            </div>
          </div>

          {/* RIGHT: EDITORIAL PHILOSOPHY (6 cols) */}
          <div className="lg:col-span-6 space-y-8">
            <div>
              <span className="text-[10px] uppercase tracking-[0.35em] text-[#A6634B] font-bold block mb-3">
                {lang === 'es' ? 'Residencia Gastronómica de Autor' : 'Bespoke Culinary Residency'}
              </span>
              <h2 className="font-editorial text-4xl sm:text-6xl font-light tracking-tight text-[#121316] leading-[1.05]">
                {lang === 'es' ? (
                  <>
                    Fuego, Salmuera <br />
                    <span className="italic font-normal font-serif text-[#A6634B]">y Pesca de Origen</span>
                  </>
                ) : (
                  <>
                    Fire, Ocean Brine <br />
                    <span className="italic font-normal font-serif text-[#A6634B]">and Ancestral Harvest</span>
                  </>
                )}
              </h2>
            </div>

            <p className="text-sm sm:text-base text-[#121316]/75 font-light leading-relaxed max-w-lg">
              {lang === 'es'
                ? 'Nuestra cocina prescinde de artificios. Pescadores artesanales de la Bahía de Paracas desembarcan a diario con conchas de abanico, pulpo de roca y corvina fresca. En la arena abierta, cocinamos con leña de olivo y sarmientos de vid, maridados con vinos naturales de viñedos costeros.'
                : 'Our kitchen rejects culinary pretense. Artisanal divers from Paracas Bay arrive daily with hand-gathered sea scallops, rock octopus, and wild sea bass. Over open coastal sands, we cook with aged olive wood and vine embers, paired with natural skin-contact vintages from local valleys.'}
            </p>

            {/* THREE PILLARS */}
            <div className="space-y-4 pt-4 border-t border-[#121316]/10 text-xs">
              <div className="flex items-start gap-3.5">
                <div className="p-2 rounded-lg bg-[#EAE5D9] text-[#A6634B] shrink-0">
                  <Flame className="w-4 h-4" />
                </div>
                <div>
                  <h4 className="font-bold uppercase tracking-wider text-[11px] text-[#121316]">
                    {lang === 'es' ? 'Brasas & Ceniza' : 'Wild Embers'}
                  </h4>
                  <p className="text-[11px] text-[#121316]/70 font-light mt-0.5">
                    {lang === 'es'
                      ? 'Cocción lenta a fuego vivo bajo el cielo estrellado del desierto.'
                      : 'Slow wood-fired dining beneath stargazed desert nightfalls.'}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <div className="p-2 rounded-lg bg-[#EAE5D9] text-[#A6634B] shrink-0">
                  <Compass className="w-4 h-4" />
                </div>
                <div>
                  <h4 className="font-bold uppercase tracking-wider text-[11px] text-[#121316]">
                    {lang === 'es' ? 'Km Cero Marino' : 'Zero-Km Marine Foraging'}
                  </h4>
                  <p className="text-[11px] text-[#121316]/70 font-light mt-0.5">
                    {lang === 'es'
                      ? 'Moluscos y pesca del día capturados a pocas brazas de nuestras dunas.'
                      : 'Hand-dived scallops and daily wild catch hauled fathoms from our shore.'}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <div className="p-2 rounded-lg bg-[#EAE5D9] text-[#A6634B] shrink-0">
                  <Wine className="w-4 h-4" />
                </div>
                <div>
                  <h4 className="font-bold uppercase tracking-wider text-[11px] text-[#121316]">
                    {lang === 'es' ? 'Cava del Desierto' : 'Desert Terroir Cellar'}
                  </h4>
                  <p className="text-[11px] text-[#121316]/70 font-light mt-0.5">
                    {lang === 'es'
                      ? 'Piscos patrimoniales de bodega propia y etiquetas biodinámicas.'
                      : 'Heritage estate single-grape piscos and curated biodynamic labels.'}
                  </p>
                </div>
              </div>
            </div>

            <div className="pt-2">
              <button
                type="button"
                onClick={handleTableInquiry}
                className="inline-flex items-center gap-2 px-7 py-3 rounded-full bg-[#121316] hover:bg-[#A6634B] text-[#F5F2EB] text-[11px] uppercase tracking-[0.2em] font-semibold transition-colors cursor-pointer shadow-md"
              >
                <span>{lang === 'es' ? 'Reservar Experiencia en la Mesa' : 'Reserve Culinary Table'}</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
