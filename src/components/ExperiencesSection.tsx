import React from 'react';
import { useAura } from '../context/AuraContext';
import { ArrowUpRight } from 'lucide-react';

export const ExperiencesSection: React.FC = () => {
  const { lang, buildWhatsAppUrl } = useAura();

  const experiences = [
    {
      id: 'dune-dinner',
      title: {
        es: 'Cena Nómada sobre las Dunas',
        en: 'Nomadic Sunset Dune Dining',
      },
      tag: { es: 'Gastronomía & Fuego', en: 'Open Fire & Terroir' },
      image: 'https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=1000&q=85',
      desc: {
        es: 'Una mesa solitaria en el corazón del desierto. Antorchas vivas, chef personal y maridaje bajo las constelaciones australes.',
        en: 'A solitary table deep in the shifting desert dunes. Live torches, personal chef, and wine pairing beneath southern constellations.',
      },
    },
    {
      id: 'catamaran-sailing',
      title: {
        es: 'Navegación en Catamarán Privado',
        en: 'Private Archipelago Catamaran',
      },
      tag: { es: 'Océano Pacífico', en: 'Pacific Ocean' },
      image: 'https://images.unsplash.com/photo-1500917293891-ef795e70e1f6?auto=format&fit=crop&w=1000&q=85',
      desc: {
        es: 'Expedición marítima hacia caletas secretas y santuarios marinos. Desembarco en playas vírgenes inaccesibles por tierra.',
        en: 'Private maritime voyage exploring secluded coves and marine sanctuaries. Landing on untouched shores only reached by sea.',
      },
    },
    {
      id: 'stargazing',
      title: {
        es: 'Observación Astronómica del Desierto',
        en: 'Deep Desert Stargazing',
      },
      tag: { es: 'Cielos Limpios', en: 'Pristine Skies' },
      image: 'https://images.unsplash.com/photo-1506703719100-a0f3a48c0f86?auto=format&fit=crop&w=1000&q=85',
      desc: {
        es: 'Uno de los cielos más despejados del planeta. Sesión guiada con telescopio Celestron y cata de piscos añejados.',
        en: 'Among the planet’s clearest night canopies. Guided observation with Celestron optical gear and aged pisco tasting.',
      },
    },
  ];

  const handleInquire = (title: string) => {
    const text =
      lang === 'es'
        ? `Hola AURA Concierge, deseo reservar la experiencia: "${title}".`
        : `Hello AURA Concierge, looking to book the curated experience: "${title}".`;
    window.open(buildWhatsAppUrl(text), '_blank');
  };

  return (
    <section id="experiencias" className="py-16 sm:py-24 px-6 sm:px-10 bg-[#F5F2EB] text-[#121316] relative">
      <div className="max-w-6xl mx-auto">
        {/* HEADER */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-6 mb-12 sm:mb-16 border-b border-[#121316]/10">
          <div>
            <span className="text-[10px] uppercase tracking-[0.25em] text-[#A6634B] font-semibold block mb-2">
              05 / {lang === 'es' ? 'La Travesía' : 'Curated Journeys'}
            </span>
            <h2 className="font-editorial text-3xl sm:text-5xl font-light tracking-tight text-[#121316]">
              {lang === 'es' ? 'Experiencias de Silencio & Desierto' : 'Experiences of Silence & Sea'}
            </h2>
          </div>
          <p className="max-w-md text-xs sm:text-[13px] text-[#121316]/70 font-light leading-relaxed">
            {lang === 'es'
              ? 'Actividades privadas guiadas diseñadas a medida para reconectar con los elementos primordiales de la costa peruana.'
              : 'Private bespoke expeditions crafted to immerse guests in the elemental beauty of Peru’s southern coast.'}
          </p>
        </div>

        {/* 3 EDITORIAL CARDS (Refined & Compact) */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {experiences.map((exp) => (
            <div
              key={exp.id}
              onClick={() => handleInquire(exp.title[lang])}
              className="group flex flex-col justify-between rounded-xl overflow-hidden bg-white/70 border border-[#121316]/10 hover:border-[#121316]/30 shadow-sm hover:shadow-lg transition-all duration-400 cursor-pointer"
            >
              <div className="aspect-[16/10] w-full overflow-hidden relative">
                <img
                  src={exp.image}
                  alt={exp.title[lang]}
                  className="w-full h-full object-cover transition-transform duration-600 group-hover:scale-105"
                />
              </div>

              <div className="p-5 flex flex-col justify-between flex-1 space-y-3">
                <div>
                  <span className="text-[9px] uppercase tracking-widest text-[#A6634B] font-semibold block mb-1">
                    {exp.tag[lang]}
                  </span>
                  <h3 className="font-editorial text-xl font-light text-[#121316] group-hover:text-[#A6634B] transition-colors mb-1.5">
                    {exp.title[lang]}
                  </h3>
                  <p className="text-xs text-[#121316]/70 font-light leading-relaxed line-clamp-2">
                    {exp.desc[lang]}
                  </p>
                </div>

                <div className="pt-3 border-t border-[#121316]/10 flex items-center justify-between text-[11px] font-semibold uppercase tracking-wider text-[#121316]">
                  <span>{lang === 'es' ? 'Consultar con Concierge' : 'Inquire with Host'}</span>
                  <span className="p-1.5 rounded-full border border-[#121316]/20 group-hover:border-[#121316] transition-colors">
                    <ArrowUpRight className="w-3 h-3" />
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
