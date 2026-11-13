import React from 'react';
import { Wine, Sparkles, Compass, Flame, Check, ArrowRight, MessageCircle } from 'lucide-react';
import { useAura } from '../context/AuraContext';
import { BankBadgesRow } from '../components/OfficialBankBadges';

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
  itineraryEs: string[];
  itineraryEn: string[];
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
    itineraryEs: [
      'Día 1: Check-in VIP con Pisco Mosto Verde, atardecer en piscina temperada y cena a las brasas.',
      'Día 2: Desayuno en terraza, baño termal matutino y expedición sunset con cata en dunas.',
      'Día 3: Desayuno orgánico, masaje relajante en villa y late check-out extendido a las 4:00 PM.',
    ],
    itineraryEn: [
      'Day 1: VIP welcome with Mosto Verde pisco, sunset in heated pool & wood-fired dinner.',
      'Day 2: Terrace breakfast, morning bathhouse session & sunset dune wine tasting safari.',
      'Day 3: Organic breakfast, in-villa restorative massage & extended 4:00 PM late check-out.',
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
    itineraryEs: [
      'Día 1: Bienvenida con infusión de huerto, sesión introductoria de hidroterapia y sauna de cedro.',
      'Día 2: Yoga al amanecer en terraza del mar, ritual de piedras volcánicas y baño de sonido 432Hz.',
      'Día 3: Inmersión en pozas termales a 38°C, masaje craneofacial y cena botánica con maridaje ligero.',
      'Día 4: Desayuno desintoxicante, baño en pozo frío revitalizante y salida relajada.',
    ],
    itineraryEn: [
      'Day 1: Garden herbal welcome, introductory hydrotherapy circuit & cedar dry sauna.',
      'Day 2: Ocean sunrise yoga, signature volcanic hot stone ritual & 432Hz acoustic sound bath.',
      'Day 3: 38°C thermal waters immersion, craniofacial therapy & botanical dinner pairing.',
      'Day 4: Restorative detox breakfast, revitalizing cold plunge & tranquil departure.',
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
      'Navegación privada de 3 horas en yate hacia Islas Ballestas',
      'Travesía guiada en 4x4 de alta gama por dunas vírgenes de Paracas',
      'Almuerzo campestre con ceviche fresco preparado a bordo',
      'Equipo completo de snorkel, paddle board y avistamiento',
    ],
    inclusionsEn: [
      '2-night stay in The Horizon Cliff Residence',
      '3-hour private luxury yacht cruise to Ballestas Islands & marine reserve',
      'Guided premium 4x4 desert crossing through untouched dunes',
      'Gourmet fresh ceviche al-fresco lunch prepared onboard',
      'Full carbon-fiber snorkel & paddle board gear included',
    ],
    itineraryEs: [
      'Día 1: Recepción en villa acantilado, cóctel al atardecer y cena de pesca del día.',
      'Día 2: Zarpe matutino en yate privado hacia caletas vírgenes, avistamiento de fauna y picnic marino.',
      'Día 3: Safari en camioneta 4x4 por las dunas más altas de Paracas y retorno al santuario.',
    ],
    itineraryEn: [
      'Day 1: Arrival at cliff residence, sunset ocean cocktail & fresh catch dinner.',
      'Day 2: Morning private yacht departure to secluded coves, wildlife spotting & sea picnic.',
      'Day 3: 4x4 sand safari across the highest coastal dunes & sanctuary farewell.',
    ],
    icon: <Compass className="w-4 h-4 text-[#B87333]" />,
  },
  {
    id: 'gourmet-fuego',
    nameEs: 'Retiro Gastronómico Fuego Marino',
    nameEn: 'Coastal Embers Culinary Sanctuary',
    durationEs: '3 Días / 2 Noches',
    durationEn: '3 Days / 2 Nights',
    taglineEs: 'Menú degustación privado de 7 tiempos, cata de cosechas peruanas y taller con chef',
    taglineEn: '7-course private tasting dinner, rare Peruvian cellar flight, and chef masterclass',
    regularPriceUsd: 2150,
    promoPriceUsd: 1520,
    image: 'https://images.unsplash.com/photo-1555396273-367ea4eb4db5?auto=format&fit=crop&w=1200&q=85',
    inclusionsEs: [
      'Estadía de 2 noches en Villa Duna o Jardín Botánico',
      'Cena de 7 tiempos con maridaje guiada por nuestro Chef Ejecutivo',
      'Cata privada en cava subterránea con nuestro sommelier',
      'Clase magistral de preparación de ceviche y pisco sour de autor',
      'Desayuno gourmet a la carta servido sin límite horario',
    ],
    inclusionsEn: [
      '2-night stay in private Dune or Garden Sanctuary Villa',
      '7-course chef-guided tasting dinner with grand reserve wine flight',
      'Private subterranean wine cellar tasting with resident sommelier',
      'Hands-on ceviche and bespoke craft pisco cocktail masterclass',
      'Gourmet artisanal breakfast served with no time restrictions',
    ],
    itineraryEs: [
      'Día 1: Cóctel botánico de bienvenida, visita a la cava y cena de 7 tiempos a las brasas.',
      'Día 2: Masterclass matutina de cocina marina, tarde en piscina temperada y maridaje al atardecer.',
      'Día 3: Desayuno degustación extendido y cata de piscos mosto verde antes del check-out.',
    ],
    itineraryEn: [
      'Day 1: Welcome botanical cocktail, cellar inspection & 7-course wood-fired tasting menu.',
      'Day 2: Morning seafood culinary masterclass, afternoon plunge pool & sunset tasting.',
      'Day 3: Extended champagne breakfast & private pisco flight before departure.',
    ],
    icon: <Flame className="w-4 h-4 text-[#B87333]" />,
  },
];

export const PaquetesPage: React.FC = () => {
  const { lang, currency, exchangeRate, setBookingOpen, buildWhatsAppUrl } = useAura();

  const handleBookPackage = () => {
    setBookingOpen(true);
  };

  const handleWhatsAppInquiry = (pkg: PackageDeal) => {
    const text =
      lang === 'es'
        ? `Hola AURA Concierge, deseo consultar disponibilidad y reservar el paquete "${pkg.nameEs}".`
        : `Hello AURA Concierge, I would like to check availability and book the "${pkg.nameEn}" package.`;
    window.open(buildWhatsAppUrl(text), '_blank');
  };

  return (
    <div className="pt-24 sm:pt-28 pb-20 bg-[#0A0B0D] text-[#F5F2EB] min-h-screen">
      <div className="max-w-6xl mx-auto px-6 sm:px-10 space-y-12">
        {/* HEADER */}
        <div className="space-y-4 max-w-3xl">
          <span className="text-[10px] uppercase tracking-[0.3em] text-[#D8CFBC] font-mono">
            {lang === 'es' ? 'Curaduría de Estadías AURA' : 'AURA Curated Journeys'}
          </span>
          <h1 className="font-editorial text-4xl sm:text-6xl font-light tracking-tight text-white leading-[1.05]">
            {lang === 'es' ? 'Paquetes de Autor con Beneficios' : 'Signature Author Retreats'}
          </h1>
          <p className="text-xs sm:text-sm text-white/70 font-light leading-relaxed">
            {lang === 'es'
              ? 'Experiencias de estadía integral diseñadas para disfrutar de lo más excelso de AURA con hasta un 32% de ahorro garantizado frente a tarifas individuales. Incluyen villa privada, menús de degustación, spa termal y expediciones.'
              : 'Complete journey retreats curated to unlock the ultimate essence of AURA with up to 32% bundled savings. Each includes private villa, tasting dinners, thermal wellness, and desert expeditions.'}
          </p>
        </div>

        {/* PACKAGES LIST */}
        <div className="space-y-12">
          {PACKAGES.map((pkg, idx) => {
            const savingsUsd = pkg.regularPriceUsd - pkg.promoPriceUsd;
            const savingsPct = Math.round((savingsUsd / pkg.regularPriceUsd) * 100);

            const displayRegular =
              currency === 'PEN'
                ? `S/ ${Math.round(pkg.regularPriceUsd * exchangeRate).toLocaleString('es-PE')}`
                : `$${pkg.regularPriceUsd.toLocaleString('en-US')} USD`;

            const displayPromo =
              currency === 'PEN'
                ? `S/ ${Math.round(pkg.promoPriceUsd * exchangeRate).toLocaleString('es-PE')}`
                : `$${pkg.promoPriceUsd.toLocaleString('en-US')} USD`;

            const displayInstallment =
              currency === 'PEN'
                ? `S/ ${Math.round((pkg.promoPriceUsd * exchangeRate) / 12).toLocaleString('es-PE')}`
                : `$${Math.round(pkg.promoPriceUsd / 12)}`;

            return (
              <div
                key={pkg.id}
                className="bg-[#121316] border border-white/10 hover:border-white/30 rounded-2xl overflow-hidden transition-all duration-300 grid grid-cols-1 lg:grid-cols-12"
              >
                {/* Image & Tag */}
                <div className="lg:col-span-5 relative aspect-[16/11] lg:aspect-auto overflow-hidden">
                  <img
                    src={pkg.image}
                    alt={lang === 'es' ? pkg.nameEs : pkg.nameEn}
                    className="w-full h-full object-cover brightness-[0.88] hover:scale-105 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent pointer-events-none" />

                  {/* Tag */}
                  <div className="absolute top-4 left-4 flex items-center gap-2">
                    <span className="text-[10px] font-mono uppercase tracking-widest text-white bg-black/70 backdrop-blur-md px-3 py-1 rounded">
                      {lang === 'es' ? pkg.durationEs : pkg.durationEn}
                    </span>
                    <span className="text-[10px] font-mono uppercase tracking-widest text-black bg-[#D8CFBC] font-bold px-2 py-1 rounded">
                      -{savingsPct}% OFF
                    </span>
                  </div>
                </div>

                {/* Details */}
                <div className="lg:col-span-7 p-6 sm:p-8 flex flex-col justify-between space-y-6">
                  <div>
                    <div className="flex items-center gap-2 mb-2">
                      {pkg.icon}
                      <span className="text-[10px] uppercase tracking-widest text-[#D8CFBC] font-mono font-medium">
                        0{idx + 1} / {lang === 'es' ? 'Itinerario de Autor' : 'Curated Itinerary'}
                      </span>
                    </div>

                    <h2 className="font-editorial text-2xl sm:text-3xl font-light text-white leading-tight">
                      {lang === 'es' ? pkg.nameEs : pkg.nameEn}
                    </h2>
                    <p className="text-xs text-white/60 font-light mt-2 leading-relaxed">
                      {lang === 'es' ? pkg.taglineEs : pkg.taglineEn}
                    </p>
                  </div>

                  {/* Inclusions */}
                  <div className="space-y-2 py-3 border-y border-white/10">
                    <span className="text-[10px] uppercase tracking-widest text-white/40 font-mono block mb-1">
                      {lang === 'es' ? 'Beneficios Incluidos en el Paquete:' : 'Package Inclusions:'}
                    </span>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs text-white/80">
                      {(lang === 'es' ? pkg.inclusionsEs : pkg.inclusionsEn).map((inc, i) => (
                        <div key={i} className="flex items-start gap-2">
                          <Check className="w-3.5 h-3.5 text-[#25D366] shrink-0 mt-0.5" />
                          <span className="leading-snug">{inc}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Daily Itinerary Accordion / Preview */}
                  <div className="p-3.5 rounded-xl bg-white/[0.02] border border-white/5 space-y-1.5">
                    <span className="text-[10px] uppercase tracking-widest text-[#D8CFBC] font-mono block">
                      {lang === 'es' ? 'Programa Sugerido:' : 'Suggested Itinerary:'}
                    </span>
                    {(lang === 'es' ? pkg.itineraryEs : pkg.itineraryEn).map((day, dIdx) => (
                      <p key={dIdx} className="text-[11px] text-white/60 leading-relaxed">
                        {day}
                      </p>
                    ))}
                  </div>

                  {/* Price & Action Row */}
                  <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pt-2">
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="text-xs text-white/40 line-through">
                          {displayRegular}
                        </span>
                        <span className="text-[10px] text-[#25D366] font-mono font-bold">
                          {lang === 'es' ? `Ahorras ${currency === 'PEN' ? `S/ ${Math.round(savingsUsd * exchangeRate)}` : `$${savingsUsd} USD`}` : `Save ${savingsUsd} USD`}
                        </span>
                      </div>
                      <div className="flex items-baseline gap-1 mt-0.5">
                        <span className="text-2xl font-bold font-mono text-white">
                          {displayPromo}
                        </span>
                        <span className="text-xs text-white/50">
                          /{lang === 'es' ? 'paquete total' : 'total package'}
                        </span>
                      </div>
                      <span className="text-[10px] text-[#D8CFBC] font-mono block mt-1">
                        {lang === 'es'
                          ? `o 12 cuotas fijas de ${displayInstallment} sin intereses`
                          : `or 12 interest-free installments of ${displayInstallment}`}
                      </span>
                    </div>

                    <div className="flex items-center gap-3">
                      <button
                        type="button"
                        onClick={() => handleWhatsAppInquiry(pkg)}
                        className="p-2.5 rounded-lg border border-white/20 hover:border-white/50 text-white hover:text-[#25D366] transition-colors cursor-pointer"
                        title="Consultar por WhatsApp"
                      >
                        <MessageCircle className="w-4 h-4" />
                      </button>

                      <button
                        type="button"
                        onClick={handleBookPackage}
                        className="py-2.5 px-5 rounded-lg bg-white text-black hover:bg-[#D8CFBC] text-xs font-bold uppercase tracking-wider transition-all shadow-md flex items-center gap-1.5 cursor-pointer"
                      >
                        <span>{lang === 'es' ? 'Reservar Paquete' : 'Book Package'}</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* BANK ALLIANCES BANNER */}
        <div className="p-6 rounded-xl bg-[#121316] border border-white/10 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="space-y-1">
            <span className="text-xs font-semibold text-white block">
              {lang === 'es' ? 'Financiamiento en Cuotas Sin Intereses' : '0% Interest Financing Available'}
            </span>
            <span className="text-[11px] text-white/60 block">
              {lang === 'es'
                ? 'Todos los paquetes de autor pueden abonarse en 3, 6, 9 o 12 cuotas fijas sin comisiones.'
                : 'All signature packages are eligible for up to 12 zero-interest monthly installments.'}
            </span>
          </div>
          <BankBadgesRow />
        </div>
      </div>
    </div>
  );
};
