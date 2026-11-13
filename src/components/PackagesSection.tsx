import React from 'react';
import { motion } from 'framer-motion';
import { Sparkles, Check, ArrowRight, Heart, Compass, Wine } from 'lucide-react';
import { useAura } from '../context/AuraContext';
import { BankBadgesRow } from './OfficialBankBadges';

interface PackageDeal {
  id: string;
  nameEs: string;
  nameEn: string;
  durationEs: string;
  durationEn: string;
  taglineEs: string;
  taglineEn: string;
  regularPriceUsd: number;
  promoPriceUsd: number;
  image: string;
  inclusionsEs: string[];
  inclusionsEn: string[];
  icon: React.ReactNode;
}

const PACKAGES: PackageDeal[] = [
  {
    id: 'escape-intimo',
    nameEs: 'Escape Íntimo Dunas & Mar',
    nameEn: 'Intimate Dunes & Ocean Escape',
    durationEs: '3 Días / 2 Noches',
    durationEn: '3 Days / 2 Nights',
    taglineEs: 'Villa con piscina temperada, cena maridaje a las brasas y cata en el desierto',
    taglineEn: 'Private plunge pool villa, embers wine-pairing dinner, and sunset dune tasting',
    regularPriceUsd: 1890,
    promoPriceUsd: 1320,
    image: 'https://images.unsplash.com/photo-1540541338287-41700207dee6?auto=format&fit=crop&w=1200&q=85',
    inclusionsEs: [
      'Estadía de 2 noches en Villa Duna con piscina privada temperada',
      'Desayuno orgánico servido diariamente en su terraza privada',
      'Cena degustación maridada a las brasas para dos comensales',
      'Cata de vinos y destilados de autor al atardecer en las dunas',
      'Late check-out garantizado hasta las 4:00 PM',
    ],
    inclusionsEn: [
      '2-night stay in private Dune Pool Villa with heated plunge',
      'Daily artisanal organic breakfast served on private terrace',
      '5-course wood-fired tasting dinner with wine pairing for two',
      'Sunset dune wine and bespoke spirits tasting expedition',
      'Guaranteed late check-out until 4:00 PM',
    ],
    icon: <Wine className="w-4 h-4 text-[#B87333]" />,
  },
  {
    id: 'retiro-bienestar',
    nameEs: 'Retiro Holístico Bienestar & Silencio',
    nameEn: 'Holistic Silence & Bathhouse Sanctuary',
    durationEs: '4 Días / 3 Noches',
    durationEn: '4 Days / 3 Nights',
    taglineEs: 'Inmersión termal, masajes con piedras calientes y sonido curativo 432Hz',
    taglineEn: 'Thermal hydrotherapy, desert hot stone rituals, and 432Hz sound baths',
    regularPriceUsd: 2650,
    promoPriceUsd: 1850,
    image: 'https://images.unsplash.com/photo-1544161515-4ab6ce6db874?auto=format&fit=crop&w=1200&q=85',
    inclusionsEs: [
      'Estadía de 3 noches en Villa Jardín & Santuario Botánico',
      'Circuito hidrotermal diario ilimitado (pozas 38°C y 14°C)',
      'Ritual corporal de piedras calientes volcánicas de 90 min por huésped',
      'Sesión privada de yoga y meditación al amanecer frente al mar',
      'Menú botánico detox y cata de infusiones orgánicas del huerto',
    ],
    inclusionsEn: [
      '3-night stay in Courtyard Garden Sanctuary Villa',
      'Unlimited daily bathhouse circuit (38°C heated & 14°C cold plunge)',
      '90-min bespoke volcanic hot stone body ritual per guest',
      'Private sunrise yoga and ocean breathwork session',
      'Curated botanical detox dining & organic garden infusions',
    ],
    icon: <Sparkles className="w-4 h-4 text-[#B87333]" />,
  },
  {
    id: 'expedicion-marina',
    nameEs: 'Aventura Marina & Desierto Privado',
    nameEn: 'Marine Wildlife & Private Desert Crossing',
    durationEs: '3 Días / 2 Noches',
    durationEn: '3 Days / 2 Nights',
    taglineEs: 'Expedición en yate privado a caletas vírgenes y travesía en 4x4 por las dunas',
    taglineEn: 'Private yacht charter to virgin coves and luxury 4x4 dunes expedition',
    regularPriceUsd: 2350,
    promoPriceUsd: 1650,
    image: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1200&q=85',
    inclusionsEs: [
      'Estadía de 2 noches en Residencia Acantilado Horizonte',
      'Travesía en yate privado de 3 horas por caletas vírgenes de Paracas',
      'Expedición privada en 4x4 por dunas con picnic de lujo al solsticio',
      'Equipos de kayak y paddleboard a disposición exclusiva',
      'Traslado privado ida y vuelta desde Lima o helipuerto',
    ],
    inclusionsEn: [
      '2-night stay in Horizon Cliff Residence with infinity lap pool',
      '3-hour private luxury yacht charter around Paracas virgin coves',
      'Sunset 4x4 desert dunes expedition with luxury desert picnic',
      'Unlimited private access to sea kayaks and stand-up paddleboards',
      'Complimentary private SUV transfer from Lima or on-site helipad',
    ],
    icon: <Compass className="w-4 h-4 text-[#B87333]" />,
  },
  {
    id: 'luna-de-miel',
    nameEs: 'Celebración Romántica & Luna de Miel',
    nameEn: 'Honeymoon & Romantic Celebration',
    durationEs: '3 Días / 2 Noches',
    durationEn: '3 Days / 2 Nights',
    taglineEs: 'Champagne de bienvenida, cena privada en la playa y baño celestial',
    taglineEn: 'Welcome French Champagne, private beach dinner, and starlit soaking bath',
    regularPriceUsd: 2890,
    promoPriceUsd: 1990,
    image: 'https://images.unsplash.com/photo-1512918728675-ed5a9ecdebfd?auto=format&fit=crop&w=1200&q=85',
    inclusionsEs: [
      'Estadía de 2 noches en Pabellón Celestial & Observatorio',
      'Botella de Champagne Moët & Chandon y fresas silvestres',
      'Cena romántica privada a la luz de las velas frente al oleaje',
      'Baño de tina sensorial con sales del desierto, aceites y velas',
      'Desayuno flotante servido en la piscina de su villa',
    ],
    inclusionsEn: [
      '2-night stay in Celestial Penthouse Pavilion with rooftop observatory',
      'Welcome chilled Moët & Chandon Champagne with organic berries',
      'Private 5-course beachfront candlelight dinner for two',
      'Sensory starlit bath ritual with desert essential oils and candlelights',
      'Floating signature breakfast served in private plunge pool',
    ],
    icon: <Heart className="w-4 h-4 text-[#E6007E]" />,
  },
];

export const PackagesSection: React.FC = () => {
  const { lang, currency, exchangeRate, setBookingOpen, buildWhatsAppUrl } = useAura();

  const handleBookPackage = (_pkg: PackageDeal) => {
    setBookingOpen(true);
  };

  const handleInquireWhatsApp = (pkg: PackageDeal) => {
    const text =
      lang === 'es'
        ? `Hola AURA Sanctuary, deseo reservar el paquete "${pkg.nameEs}".`
        : `Hello AURA Sanctuary, I would like to book the package "${pkg.nameEn}".`;
    window.open(buildWhatsAppUrl(text), '_blank');
  };

  return (
    <section id="paquetes" className="py-16 sm:py-24 px-6 sm:px-10 bg-[#121316] text-[#F5F2EB] relative overflow-hidden">
      <div className="max-w-6xl mx-auto space-y-12">
        {/* SECTION HEADER */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-6 border-b border-white/10">
          <div>
            <span className="text-[10px] uppercase tracking-[0.25em] text-[#D8CFBC] font-medium block mb-2">
              04 / {lang === 'es' ? 'Estadías Completas' : 'Curated Packages'}
            </span>
            <h2 className="font-editorial text-3xl sm:text-5xl font-light tracking-tight text-[#F5F2EB]">
              {lang === 'es' ? 'Paquetes de Autor con Beneficios' : 'Signature All-Inclusive Packages'}
            </h2>
          </div>
          <p className="max-w-md text-xs sm:text-[13px] text-[#EAE5D9]/70 font-light leading-relaxed">
            {lang === 'es'
              ? 'Paquetes completos que integran villa privada, alta gastronomía marina, bienestar termal y expediciones con hasta 32% de ahorro.'
              : 'Complete getaways pairing private villa sanctuary, wood-fired gastronomy, thermal healing, and desert journeys with up to 32% savings.'}
          </p>
        </div>

        {/* 4 REFINED COMMERCIAL PACKAGES CARDS */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 sm:gap-8">
          {PACKAGES.map((pkg, idx) => {
            const savingsUsd = pkg.regularPriceUsd - pkg.promoPriceUsd;
            const savingsPct = Math.round((savingsUsd / pkg.regularPriceUsd) * 100);

            const displayRegular =
              currency === 'PEN'
                ? `S/ ${(pkg.regularPriceUsd * exchangeRate).toLocaleString('es-PE')}`
                : `$${pkg.regularPriceUsd} USD`;

            const displayPromo =
              currency === 'PEN'
                ? `S/ ${(pkg.promoPriceUsd * exchangeRate).toLocaleString('es-PE')}`
                : `$${pkg.promoPriceUsd} USD`;

            const monthlyInstallment =
              currency === 'PEN'
                ? `S/ ${(Math.round(pkg.promoPriceUsd * exchangeRate) / 12).toFixed(2)}`
                : `$${(pkg.promoPriceUsd / 12).toFixed(2)}`;

            return (
              <motion.div
                key={pkg.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{ duration: 0.6, delay: idx * 0.1 }}
                className="group rounded-2xl overflow-hidden border border-white/15 bg-white/[0.02] hover:bg-white/[0.04] transition-all duration-400 hover:border-white/35 shadow-xl flex flex-col justify-between"
              >
                {/* PHOTO STAGE (Sleek height) */}
                <div className="relative h-44 sm:h-52 overflow-hidden">
                  <img
                    src={pkg.image}
                    alt={lang === 'es' ? pkg.nameEs : pkg.nameEn}
                    className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#121316] via-transparent to-black/30" />

                  <div className="absolute top-3 left-3 flex items-center gap-2">
                    <span className="font-mono text-[10px] font-bold text-white bg-black/75 backdrop-blur-md px-2.5 py-1 border border-white/20">
                      {lang === 'es' ? pkg.durationEs : pkg.durationEn}
                    </span>
                    <span className="font-mono text-[10px] font-black text-white bg-[#E6007E] px-2.5 py-1 shadow-sm">
                      -{savingsPct}% DTO
                    </span>
                  </div>
                </div>

                {/* DETAILS BODY */}
                <div className="p-5 sm:p-6 flex flex-col justify-between flex-1 space-y-4">
                  <div className="space-y-2">
                    <div className="flex items-center gap-1.5">
                      {pkg.icon}
                      <span className="text-[9px] uppercase tracking-widest text-[#D8CFBC] font-semibold">
                        {lang === 'es' ? 'Experiencia Todo Incluido' : 'All-Inclusive Sanctuary Experience'}
                      </span>
                    </div>

                    <h3 className="font-editorial text-xl sm:text-2xl font-light text-[#F5F2EB] group-hover:text-[#D8CFBC] transition-colors">
                      {lang === 'es' ? pkg.nameEs : pkg.nameEn}
                    </h3>

                    <p className="text-xs text-[#EAE5D9]/75 font-light leading-relaxed line-clamp-2">
                      {lang === 'es' ? pkg.taglineEs : pkg.taglineEn}
                    </p>

                    <ul className="space-y-1.5 pt-3 border-t border-white/10 text-[11px] text-[#EAE5D9]/85">
                      {(lang === 'es' ? pkg.inclusionsEs : pkg.inclusionsEn).map((item, i) => (
                        <li key={i} className="flex items-start gap-2">
                          <Check className="w-3 h-3 text-[#25D366] shrink-0 mt-0.5" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Commercial Price Block */}
                  <div className="pt-4 border-t border-white/15 space-y-3">
                    <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2">
                      <div>
                        <div className="flex items-center gap-1.5 text-[10px] text-[#D8CFBC]/70">
                          <span>{lang === 'es' ? 'Regular:' : 'Regular:'}</span>
                          <span className="line-through">{displayRegular}</span>
                        </div>
                        <div className="flex items-baseline gap-2 pt-0.5">
                          <span className="font-editorial text-2xl sm:text-3xl font-bold text-white leading-none">
                            {displayPromo}
                          </span>
                          <span className="text-[9px] uppercase text-[#25D366] font-bold">
                            {lang === 'es' ? 'Tarifa Especial' : 'Special Rate'}
                          </span>
                        </div>
                        <div className="text-[10px] text-[#D8CFBC] pt-0.5">
                          {lang === 'es'
                            ? `12 cuotas sin intereses de ${monthlyInstallment} / mes`
                            : `12 zero-interest installments of ${monthlyInstallment} / mo`}
                        </div>
                      </div>

                      <div className="shrink-0">
                        <BankBadgesRow banks={['bcp', 'interbank', 'bbva']} />
                      </div>
                    </div>

                    {/* CTAs */}
                    <div className="grid grid-cols-2 gap-2 pt-1">
                      <button
                        type="button"
                        onClick={() => handleBookPackage(pkg)}
                        className="py-2.5 rounded-lg bg-white hover:bg-[#D8CFBC] text-[#121316] text-[10px] uppercase tracking-widest font-black transition-all cursor-pointer shadow-md text-center flex items-center justify-center gap-1.5"
                      >
                        <span>{lang === 'es' ? 'Reservar' : 'Book'}</span>
                        <ArrowRight className="w-3 h-3" />
                      </button>

                      <button
                        type="button"
                        onClick={() => handleInquireWhatsApp(pkg)}
                        className="py-2.5 rounded-lg border border-white/20 hover:border-white text-white text-[10px] uppercase tracking-widest font-bold transition-all cursor-pointer hover:bg-white/5 text-center"
                      >
                        {lang === 'es' ? 'WhatsApp' : 'WhatsApp'}
                      </button>
                    </div>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
