import React from 'react';
import { motion } from 'framer-motion';
import { useAura } from '../context/AuraContext';

export const ManifestoSection: React.FC = () => {
  const { lang } = useAura();

  return (
    <section id="manifiesto" className="py-16 sm:py-24 px-6 sm:px-10 bg-[#F5F2EB] text-[#121316] relative overflow-hidden">
      <div className="max-w-6xl mx-auto">
        {/* TOP SUBTLE NUMBER / EYEBROW */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.6 }}
          className="flex items-center justify-between pb-6 mb-12 sm:mb-16 border-b border-[#121316]/10 text-xs uppercase tracking-[0.25em] text-[#121316]/60 font-medium"
        >
          <span>01 / {lang === 'es' ? 'El Manifiesto' : 'The Manifesto'}</span>
          <span>{lang === 'es' ? 'Arquitectura & Paisaje' : 'Architecture & Landscape'}</span>
        </motion.div>

        {/* ASYMMETRIC GRID: Large Typography Statement + Architectural Sculpture */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* LEFT: Deep Editorial Text Block (7 cols) */}
          <div className="lg:col-span-7 space-y-8 sm:space-y-12">
            <motion.h2
              initial={{ opacity: 0, y: 35 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
              className="font-editorial text-3xl sm:text-5xl lg:text-6xl font-light leading-[1.08] tracking-tight text-[#121316]"
            >
              {lang === 'es' ? (
                <>
                  No construimos sobre el paisaje. <br />
                  <span className="italic font-normal font-serif text-[#A6634B]">
                    Nos rendimos ante su silencio.
                  </span>
                </>
              ) : (
                <>
                  We do not build upon the earth. <br />
                  <span className="italic font-normal font-serif text-[#A6634B]">
                    We surrender to its silence.
                  </span>
                </>
              )}
            </motion.h2>

            <motion.p
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.8, delay: 0.15 }}
              className="text-sm sm:text-base text-[#121316]/75 leading-relaxed max-w-xl font-light"
            >
              {lang === 'es'
                ? 'AURA nació de una premisa radical: eliminar todo lo accesorio para que la inmensidad del desierto de Paracas y el horizonte marino sean los verdaderos protagonistas. Cada villa fue esculpida con muros de hormigón pigmentado con arena local, travertino sin pulir y lino crudo que envejece con nobleza ante el viento del sur.'
                : 'AURA was conceived from a radical premise: stripping away the extraneous so that the vastness of the Paracas dunes and the Pacific ocean horizon become the true protagonists. Each villa was sculpted with rammed-earth concrete tinted with local sands, unhoned travertine, and raw linen that patinas gracefully with the southern winds.'}
            </motion.p>

            {/* THREE ARCHITECTURAL PILLARS WITH STAGGER */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 pt-6 border-t border-[#121316]/10 text-xs">
              {[
                {
                  roman: 'I.',
                  title: lang === 'es' ? 'Materia Pura' : 'Raw Matter',
                  desc: lang === 'es' ? 'Travertino rústico, maderas quemadas al fuego y hormigón arenado.' : 'Unhoned travertine, scorched timbers, and desert-sand concrete.',
                },
                {
                  roman: 'II.',
                  title: lang === 'es' ? 'Luz como Forma' : 'Light as Form',
                  desc: lang === 'es' ? 'Patios interiores que capturan el sol cenital y proyectan sombras dinámicas.' : 'Interior atriums capturing zenith rays and projecting kinetic shadows.',
                },
                {
                  roman: 'III.',
                  title: lang === 'es' ? 'Aislamiento' : 'Seclusion',
                  desc: lang === 'es' ? 'Solo 12 villas privadas en 18 hectáreas costeras protegidas.' : 'Only 12 standalone villas set across 18 protected coastal hectares.',
                },
              ].map((pillar, i) => (
                <motion.div
                  key={pillar.roman}
                  initial={{ opacity: 0, y: 25 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: 0.2 + i * 0.1 }}
                  className="space-y-1.5"
                >
                  <span className="block font-serif text-lg font-bold text-[#A6634B]">{pillar.roman}</span>
                  <h4 className="font-bold uppercase tracking-wider text-[11px] text-[#121316]">
                    {pillar.title}
                  </h4>
                  <p className="text-[11px] text-[#121316]/70 leading-relaxed font-light">
                    {pillar.desc}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>

          {/* RIGHT: High-Fashion Architectural Visual Spread (5 cols) */}
          <motion.div
            initial={{ opacity: 0, scale: 0.94 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5 relative"
          >
            <div className="relative aspect-[3/4] w-full rounded-2xl overflow-hidden shadow-2xl">
              <img
                src="https://images.unsplash.com/photo-1600585154526-990dced4db0d?auto=format&fit=crop&w=1200&q=85"
                alt="AURA Architectural Detail"
                className="w-full h-full object-cover transition-transform duration-1000 ease-out hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />
              
              <div className="absolute bottom-6 left-6 right-6 text-white text-xs">
                <span className="text-[9px] uppercase tracking-[0.3em] text-[#D8CFBC] block mb-1">
                  {lang === 'es' ? 'Detalle Arquitectónico' : 'Architectural Detail'}
                </span>
                <p className="font-editorial text-xl italic font-light text-[#F5F2EB]">
                  {lang === 'es' ? 'La piedra en comunión con el viento costero' : 'Stone in quiet dialogue with coastal breeze'}
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
