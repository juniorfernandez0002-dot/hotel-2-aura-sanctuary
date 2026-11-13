import React from 'react';
import { useAura } from '../context/AuraContext';
import { Droplets, Sparkles, Wind } from 'lucide-react';

export const WellnessSection: React.FC = () => {
  const { lang, buildWhatsAppUrl } = useAura();

  const handleWellnessInquiry = () => {
    const text =
      lang === 'es'
        ? 'Hola AURA Concierge, deseo información sobre los Rituales de Baño Termal y Sound Bath.'
        : 'Hello AURA Concierge, looking for information on Thermal Bathhouse & Sound Healing rituals.';
    window.open(buildWhatsAppUrl(text), '_blank');
  };

  return (
    <section id="wellness" className="py-16 sm:py-24 px-6 sm:px-10 bg-[#121316] text-[#F5F2EB] relative overflow-hidden">
      <div className="max-w-6xl mx-auto">
        {/* HEADER */}
        <div className="flex items-center justify-between pb-6 mb-12 sm:mb-16 border-b border-white/10 text-xs uppercase tracking-[0.25em] text-[#D8CFBC] font-medium">
          <span>04 / {lang === 'es' ? 'El Baño Termal' : 'The Bathhouse'}</span>
          <span>EL RITUAL &middot; WELLNESS</span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* LEFT: EDITORIAL COPY (6 cols) */}
          <div className="lg:col-span-6 space-y-8">
            <div>
              <span className="text-[10px] uppercase tracking-[0.35em] text-[#D8CFBC] font-semibold block mb-3">
                {lang === 'es' ? 'Sanación Ancestral & Hidroterapia' : 'Hydrotherapy & Sound Healing'}
              </span>
              <h2 className="font-editorial text-4xl sm:text-6xl font-light tracking-tight text-[#F5F2EB] leading-[1.05]">
                {lang === 'es' ? (
                  <>
                    El Agua en Reposo <br />
                    <span className="italic font-normal font-serif text-[#D8CFBC]">bajo el Cielo Austral</span>
                  </>
                ) : (
                  <>
                    Stillness of Waters <br />
                    <span className="italic font-normal font-serif text-[#D8CFBC]">beneath Southern Skies</span>
                  </>
                )}
              </h2>
            </div>

            <p className="text-sm sm:text-base text-[#EAE5D9]/75 font-light leading-relaxed max-w-lg">
              {lang === 'es'
                ? 'Un templo de hormigón y penumbra diseñado para desconectar el sistema nervioso. Circuitos de inmersión en frío a 10°C para la regeneración celular, aguas termales a 38°C enriquecidas con sales marinas y sesiones privadas de meditación sonora con cuencos de bronce al caer el sol.'
                : 'A temple of raw concrete and twilight shadow conceived to soothe the nervous system. 10°C cold contrast plunge pools for cellular renewal, 38°C geothermal mineral baths infused with coastal salts, and private sunset sound healing with hand-hammered bronze singing bowls.'}
            </p>

            {/* THREE AMENITIES */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 pt-6 border-t border-white/10 text-xs">
              <div className="space-y-2">
                <Droplets className="w-4 h-4 text-[#B87333]" />
                <h4 className="font-bold uppercase tracking-wider text-[11px] text-[#F5F2EB]">
                  {lang === 'es' ? 'Cold Plunge 10°C' : '10°C Cold Plunge'}
                </h4>
                <p className="text-[11px] text-[#EAE5D9]/60 font-light leading-relaxed">
                  {lang === 'es' ? 'Piedra de río tallada para choque térmico revitalizante.' : 'Carved river granite for vital contrast therapy.'}
                </p>
              </div>

              <div className="space-y-2">
                <Wind className="w-4 h-4 text-[#B87333]" />
                <h4 className="font-bold uppercase tracking-wider text-[11px] text-[#F5F2EB]">
                  {lang === 'es' ? 'Vapor Volcánico' : 'Volcanic Steam'}
                </h4>
                <p className="text-[11px] text-[#EAE5D9]/60 font-light leading-relaxed">
                  {lang === 'es' ? 'Infusiones de palo santo, eucalipto silvestre y muña.' : 'Infusions of sacred wood, wild eucalyptus, and Andean mint.'}
                </p>
              </div>

              <div className="space-y-2">
                <Sparkles className="w-4 h-4 text-[#B87333]" />
                <h4 className="font-bold uppercase tracking-wider text-[11px] text-[#F5F2EB]">
                  {lang === 'es' ? 'Sound Bath' : 'Sound Bath'}
                </h4>
                <p className="text-[11px] text-[#EAE5D9]/60 font-light leading-relaxed">
                  {lang === 'es' ? 'Vibraciones de cuencos en la serenidad de las dunas.' : 'Harmonic frequency immersion amidst dune quietude.'}
                </p>
              </div>
            </div>

            <div className="pt-2">
              <button
                type="button"
                onClick={handleWellnessInquiry}
                className="inline-flex items-center gap-2 px-7 py-3 rounded-full bg-[#F5F2EB] hover:bg-[#D8CFBC] text-[#121316] text-[11px] uppercase tracking-[0.2em] font-semibold transition-colors cursor-pointer shadow-md"
              >
                <span>{lang === 'es' ? 'Agendar Ritual Termal' : 'Schedule Bathhouse Ritual'}</span>
              </button>
            </div>
          </div>

          {/* RIGHT: MOODY ARCHITECTURAL BATH PHOTOGRAPHY (6 cols) */}
          <div className="lg:col-span-6 relative">
            <div className="aspect-[4/5] rounded-3xl overflow-hidden border border-white/15 shadow-2xl relative">
              <img
                src="https://images.unsplash.com/photo-1540555700478-4be289fbecef?auto=format&fit=crop&w=1200&q=85"
                alt="AURA Bathhouse"
                className="w-full h-full object-cover transition-transform duration-1000 hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
              
              <div className="absolute bottom-8 left-8 right-8 text-white">
                <span className="text-[9px] uppercase tracking-[0.3em] text-[#D8CFBC] block mb-1">
                  {lang === 'es' ? 'Piscina de Inmersión en Penumbra' : 'Twilight Plunge Pool'}
                </span>
                <p className="font-editorial text-2xl font-light italic">
                  {lang === 'es' ? 'Donde el tiempo se disuelve en agua tibia' : 'Where time dissolves in mineral waters'}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
