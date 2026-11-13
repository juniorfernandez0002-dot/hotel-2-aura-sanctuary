export interface Villa {
  id: string;
  category: 'ocean' | 'dunes' | 'master' | 'garden';
  name: { es: string; en: string };
  tagline: { es: string; en: string };
  description: { es: string; en: string };
  areaSqM: number;
  guestsMax: number;
  bedrooms: number;
  nightlyRateUsd: number;
  heroImage: string;
  gallery: string[];
  features: { es: string[]; en: string[] };
  highlights: { es: string[]; en: string[] };
  floorplanNote: { es: string; en: string };
}

export const VILLAS: Villa[] = [
  {
    id: 'dune-pool-villa',
    category: 'dunes',
    name: {
      es: 'Villa Duna con Piscina Privada',
      en: 'The Dune Pool Villa',
    },
    tagline: {
      es: 'Intimidad monolítica con piscina temperada entre dunas doradas',
      en: 'Monolithic seclusion with private heated plunge pool amidst golden dunes',
    },
    description: {
      es: 'Esculpida en hormigón texturado y madera de nogal cepillada. Se abre directamente a las ondulantes dunas con una piscina de piedra volcánica de temperatura regulada, ducha al aire libre bajo las estrellas y una cama king vestida en lino belga crudo.',
      en: 'Crafted from textured architectural concrete and brushed walnut. Seamlessly expands into rolling desert dunes with a volcanic stone heated plunge pool, open-air stargazing rain shower, and a king bed swathed in raw Belgian linen.',
    },
    areaSqM: 185,
    guestsMax: 2,
    bedrooms: 1,
    nightlyRateUsd: 680,
    heroImage:
      'https://images.unsplash.com/photo-1580587771525-78b9dba3b914?auto=format&fit=crop&w=1600&q=85',
    gallery: [
      'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=85',
      'https://images.unsplash.com/photo-1600566753376-12c8ab7fb75b?auto=format&fit=crop&w=1200&q=85',
      'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1200&q=85',
    ],
    features: {
      es: [
        'Piscina privada de inmersión en piedra volcánica (32°C)',
        'Terraza de arena privada con fogata escultórica',
        'Bañera exenta de travertino pulido con vista al desierto',
        'Ducha doble interior y ducha celestial exterior',
        'Cava privada con vinos orgánicos y destilados de autor',
      ],
      en: [
        'Private volcanic stone heated plunge pool (32°C)',
        'Private sand terrace with sculpted sunken firepit',
        'Free-standing honed travertine soaking tub overlooking dunes',
        'Dual indoor rain shower & open-air celestial shower',
        'Curated private wine cellar with organic vintages',
      ],
    },
    highlights: {
      es: ['Desayuno orgánico servido en la villa', 'Host de santuario 24/7', 'Sesión de sound healing al atardecer'],
      en: ['In-villa artisanal organic breakfast', '24/7 dedicated sanctuary host', 'Sunset desert sound healing session'],
    },
    floorplanNote: {
      es: 'Planta abierta continua · 110 m² interiores + 75 m² de solarium y piscina privada.',
      en: 'Open continuous floorplan · 110 m² interior + 75 m² private sand terrace and plunge pool.',
    },
  },
  {
    id: 'horizon-cliff-residence',
    category: 'ocean',
    name: {
      es: 'Residencia Acantilado Horizonte',
      en: 'The Horizon Cliff Residence',
    },
    tagline: {
      es: 'Arquitectura suspendida con piscina infinita de 18 metros frente al Pacífico',
      en: 'Suspended architectural master residence with an 18-meter oceanfront lap pool',
    },
    description: {
      es: 'Nuestra residencia más emblemática sobre el risco costero con vista infinita al océano. Dos dormitorios maestros independientes, sala de estar con chimenea de bioetanol, cocina de chef para cenas privadas y una terraza volada que parece flotar sobre el agua.',
      en: 'Our crowning architectural residence perched on the coastal promontory with uninterrupted ocean horizons. Two private master wings, bio-ethanol lounge fireplace, sommelier pantry for private dining, and a cantilevered deck hovering above the Pacific.',
    },
    areaSqM: 290,
    guestsMax: 4,
    bedrooms: 2,
    nightlyRateUsd: 1250,
    heroImage:
      'https://images.unsplash.com/photo-1613490493576-7fde63acd811?auto=format&fit=crop&w=1600&q=85',
    gallery: [
      'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1200&q=85',
      'https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?auto=format&fit=crop&w=1200&q=85',
      'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1200&q=85',
    ],
    features: {
      es: [
        'Piscina de nado infinito de 18 m de longitud',
        '2 suites con baños de piedra monolítica y vestidor',
        'Comedor exterior privado para 8 comensales',
        'Cava climatizada y barra de cócteles botánicos',
        'Acceso directo a sendero privado hacia la caleta',
      ],
      en: [
        'Private 18-meter cantilevered infinity lap pool',
        'Dual master suites with monolithic stone baths and walk-in dressing',
        'Outdoor al-fresco dining pavilion seating eight',
        'Temperature-controlled wine pantry & botanical bar',
        'Direct discreet access to private sea cove trail',
      ],
    },
    highlights: {
      es: ['Chef privado para cena de degustación', 'Catamarán privado a Islas Ballestas', 'Tratamiento spa de 90 min por huésped'],
      en: ['Private chef tasting dinner included', 'Private catamaran expedition to Ballestas', '90-minute bespoke spa ritual per guest'],
    },
    floorplanNote: {
      es: 'Doble ala independiente · 180 m² interiores climatizados + 110 m² de terrazas y deck volado.',
      en: 'Dual independent pavilions · 180 m² climate-controlled living + 110 m² cantilevered decks.',
    },
  },
  {
    id: 'courtyard-garden-villa',
    category: 'garden',
    name: {
      es: 'Villa Jardín & Santuario Botánico',
      en: 'The Courtyard Garden Villa',
    },
    tagline: {
      es: 'Serenidad zen alrededor de un atrio de olivos y agua en calma',
      en: 'Zen tranquility centered around an ancient olive atrium and reflective waters',
    },
    description: {
      es: 'Diseñada para quienes buscan silencio absoluto y reconexión profunda. Un patio interior ajardinado con olivos centenarios, una piscina reflectante de mármol y ventanales pivotantes de piso a techo que diluyen la frontera entre interior y naturaleza.',
      en: 'Crafted for absolute quietude and sensory renewal. Features a private enclosed courtyard with ancient olive trees, a calm marble reflection pool, and monumental pivoting glass walls that seamlessly unite interior serenity with nature.',
    },
    areaSqM: 145,
    guestsMax: 2,
    bedrooms: 1,
    nightlyRateUsd: 540,
    heroImage:
      'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1600&q=85',
    gallery: [
      'https://images.unsplash.com/photo-1600585154526-990dced4db0d?auto=format&fit=crop&w=1200&q=85',
      'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=1200&q=85',
      'https://images.unsplash.com/photo-1600566753376-12c8ab7fb75b?auto=format&fit=crop&w=1200&q=85',
    ],
    features: {
      es: [
        'Atrio botánico privado con espejo de agua',
        'Bañera de inmersión en piedra volcánica tallada a mano',
        'Esterilla de lino y cuencos tibetanos para meditación',
        'Cama king con sábanas de lino de 600 hilos',
        'Menú de infusiones andinas cosechadas en nuestro huerto',
      ],
      en: [
        'Private botanical courtyard with reflecting water mirror',
        'Hand-carved volcanic stone sunken bath',
        'Artisanal linen meditation mats & bronze singing bowls',
        'Signature king bed with 600-thread Egyptian-linen weave',
        'Herbal botanical infusion dispensary harvested on-site',
      ],
    },
    highlights: {
      es: ['Acceso ilimitado al baño termal del santuario', 'Clase privada de yoga al amanecer', 'Late check-out sin costo'],
      en: ['Unlimited access to sanctuary bathhouse', 'Private sunrise yoga & breathwork class', 'Complimentary late departure'],
    },
    floorplanNote: {
      es: 'Distribución circular introspectiva · 95 m² interiores + 50 m² de jardín amurallado.',
      en: 'Circular introspective layout · 95 m² interior + 50 m² private walled courtyard.',
    },
  },
  {
    id: 'celestial-penthouse-pavilion',
    category: 'master',
    name: {
      es: 'Pabellón Celestial & Observatorio',
      en: 'The Celestial Penthouse Pavilion',
    },
    tagline: {
      es: 'El cenit de AURA. Azotea astronómica de 360° sobre el desierto y el mar',
      en: 'The zenith of AURA. 360° astronomical rooftop gazing over desert and tides',
    },
    description: {
      es: 'Ubicada en la cota más alta del santuario. Ofrece una vista panorámica sin obstáculos de las dunas y el océano. Azotea con telescopio astronómico de alta gama, piscina temperada semicubierta y tres suites de proporciones monumentales.',
      en: 'Commanding the sanctuary’s highest topographical contour. Unrivaled 360-degree panoramas of sculpted sand and ocean tides. Features an astronomical rooftop lounge with observatory telescope, semi-sheltered heated pool, and three monumental suites.',
    },
    areaSqM: 360,
    guestsMax: 6,
    bedrooms: 3,
    nightlyRateUsd: 1800,
    heroImage:
      'https://images.unsplash.com/photo-1512918728675-ed5a9ecdebfd?auto=format&fit=crop&w=1600&q=85',
    gallery: [
      'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1200&q=85',
      'https://images.unsplash.com/photo-1600607687644-c7171b42498f?auto=format&fit=crop&w=1200&q=85',
      'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=85',
    ],
    features: {
      es: [
        'Rooftop astronómico privado con telescopio Celestron',
        'Piscina temperada de 14 m con zona de solarium suspendida',
        '3 suites independientes con balcones privados de travertino',
        'Cocina de chef totalmente equipada y sala de cata',
        'Mayordomo privado residente durante toda la estadía',
      ],
      en: [
        'Private astronomical rooftop lounge with Celestron telescope',
        '14-meter heated plunge pool with suspended sun deck',
        'Three master wings each with private travertine terrace',
        'Full gourmet show-kitchen and private sommelier tasting room',
        'Resident dedicated private butler throughout your stay',
      ],
    },
    highlights: {
      es: ['Sesión nocturna de astrofotografía guiada', 'Vinos de colección de bienvenida', 'Traslado privado en helicóptero o SUV de lujo'],
      en: ['Guided private astrophotography night session', 'Collector vintage welcome cellar', 'Private luxury SUV or heli-transfer'],
    },
    floorplanNote: {
      es: 'Tres niveles arquitectónicos · 240 m² habitables + 120 m² de rooftop y mirador.',
      en: 'Three architectural tiers · 240 m² living quarters + 120 m² private observatory deck.',
    },
  },
  {
    id: 'ocean-cove-retreat',
    category: 'ocean',
    name: {
      es: 'Retiro Caleta Privada del Pacífico',
      en: 'Pacific Cove Sanctuary',
    },
    tagline: {
      es: 'Acceso directo a la orilla rocosa y piscina marina de marea',
      en: 'Direct private shore access with a natural tidal stone pool',
    },
    description: {
      es: 'Integrada en los acantilados marinos de Paracas. Escucha el sonido de las olas rompiendo suavemente desde tu cama. Posee terraza volada de madera de teka, piscina temperada de agua salina y un solarium protegido de los vientos alisios.',
      en: 'Sculpted directly into the rocky coastal promontory of Paracas. Hear rhythmic Pacific surf from your bed. Features an ocean-cantilevered teak sun deck, saltwater heated plunge, and sheltered courtyard protected from afternoon sea breezes.',
    },
    areaSqM: 210,
    guestsMax: 2,
    bedrooms: 1,
    nightlyRateUsd: 820,
    heroImage:
      'https://images.unsplash.com/photo-1540541338287-41700207dee6?auto=format&fit=crop&w=1600&q=85',
    gallery: [
      'https://images.unsplash.com/photo-1580587771525-78b9dba3b914?auto=format&fit=crop&w=1200&q=85',
      'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=85',
      'https://images.unsplash.com/photo-1613490493576-7fde63acd811?auto=format&fit=crop&w=1200&q=85',
    ],
    features: {
      es: [
        'Piscina temperada de agua salina con borde infinito al mar',
        'Acceso peatonal privado a caleta marina de aguas calmas',
        'Chimenea exterior de leña y sala lounge al aire libre',
        'Baño con ventanales de piso a techo y bañera ovalada',
        'Telescopio marítimo para avistamiento de delfines y lobos marinos',
      ],
      en: [
        'Heated saltwater infinity plunge overlooking the Pacific',
        'Private stepped pathway down to secluded rocky cove',
        'Outdoor wood-burning hearth & open-air sunken lounge',
        'Full panoramic spa bathroom with freestanding oval tub',
        'High-power marine spotting telescope for dolphin sightings',
      ],
    },
    highlights: {
      es: ['Desayuno marino con pesca artesanal del día', 'Kayak y paddle boards privados', 'Host personal 24 horas'],
      en: ['Coastal breakfast with artisanal catch of the day', 'Private carbon-fiber kayaks & paddleboards', '24/7 personal residential host'],
    },
    floorplanNote: {
      es: 'Nivel único continuo · 130 m² interiores + 80 m² de terraza marina y piscina.',
      en: 'Single continuous level · 130 m² interior + 80 m² oceanfront deck and plunge.',
    },
  },
  {
    id: 'dune-sunset-sanctuary',
    category: 'dunes',
    name: {
      es: 'Santuario Ocaso en las Dunas',
      en: 'Dune Sunset Sanctuary',
    },
    tagline: {
      es: 'Orientación oeste para contemplar puestas de sol cobrizas sobre el desierto',
      en: 'West-facing panorama for unforgettable copper sunsets over desert ridges',
    },
    description: {
      es: 'Ubicada en una hondonada privada entre las formaciones de arena más altas. Ofrece una terraza con fogata hundida, piscina privada temperada de mármol travertino y paredes de cristal que se abren por completo para sentir la brisa marina.',
      en: 'Nestled within a secluded canyon between Paracas’ highest sand formations. Boasts a sunken firepit terrace, heated honed travertine pool, and motorized glass walls opening completely to desert trade winds.',
    },
    areaSqM: 195,
    guestsMax: 3,
    bedrooms: 1,
    nightlyRateUsd: 720,
    heroImage:
      'https://images.unsplash.com/photo-1518780664697-55e3ad937233?auto=format&fit=crop&w=1600&q=85',
    gallery: [
      'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=85',
      'https://images.unsplash.com/photo-1580587771525-78b9dba3b914?auto=format&fit=crop&w=1200&q=85',
      'https://images.unsplash.com/photo-1613490493576-7fde63acd811?auto=format&fit=crop&w=1200&q=85',
    ],
    features: {
      es: [
        'Piscina temperada de 32°C con hidromasaje integrado',
        'Fogata de leña circular hundida en la arena',
        'Ducha exterior doble bajo cielo abierto',
        'Sistema de sonido Bose con frecuencia 432Hz integrada',
        'Barra de infusiones digestivas y cata de piscos locales',
      ],
      en: [
        '32°C heated pool with integrated gentle hydro-massage jets',
        'Circular wood firepit sunken into the fine desert sands',
        'Open-air celestial rainfall double shower',
        'Bose acoustic system tuned to therapeutic 432Hz frequencies',
        'Artisanal herbal tea dispensary & curated pisco flight',
      ],
    },
    highlights: {
      es: ['Picnic privado al atardecer en las dunas vírgenes', 'Clase de yoga restaurativo al atardecer', 'Servicio de té matcha y pisco sour'],
      en: ['Sunset private dune picnic experience', 'Restorative sunset desert yoga session', 'Matcha and signature Pisco sour service'],
    },
    floorplanNote: {
      es: 'Diseño lineal horizontal · 120 m² interiores + 75 m² de terraza y fogata.',
      en: 'Horizontal linear flow · 120 m² interior + 75 m² private sand patio and hearth.',
    },
  },
  {
    id: 'pacific-cliff-pavilion',
    category: 'ocean',
    name: {
      es: 'Pabellón Acantilado del Pacífico',
      en: 'The Pacific Ocean Pavilion',
    },
    tagline: {
      es: 'Vistas frontales al horizonte oceánico con terraza volada',
      en: 'Unmatched coastal cliffside elevation with suspended ocean terrace',
    },
    description: {
      es: 'Construida con losas monolíticas de hormigón crudo y grandes paneles de cedro. Dispone de una piscina volada de nado continuo, salón comedor con bodega climatizada y master suite con cama flotante orientada al romper de las olas.',
      en: 'Engineered with raw architectural slabs and aged cedar screens. Showcases a suspended cantilever lap pool, dining salon with temperature-controlled cellar, and master suite with a floating king bed facing crashing waves.',
    },
    areaSqM: 260,
    guestsMax: 4,
    bedrooms: 2,
    nightlyRateUsd: 1100,
    heroImage:
      'https://images.unsplash.com/photo-1540555700478-4be289fbecef?auto=format&fit=crop&w=1600&q=85',
    gallery: [
      'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1200&q=85',
      'https://images.unsplash.com/photo-1613490493576-7fde63acd811?auto=format&fit=crop&w=1200&q=85',
      'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=1200&q=85',
    ],
    features: {
      es: [
        'Piscina infinita volada de 15 m con vista al horizonte',
        '2 dormitorios con camas king flotantes y baños de mármol',
        'Sala de estar acristalada con chimenea lineal',
        'Cocina de autor y despensa de vinos selectos',
        'Terraza con comedor para 6 personas y tumbonas de lino',
      ],
      en: [
        '15-meter cantilevered infinity plunge pool',
        '2 suites with floating king beds & monolithic marble baths',
        'Glass-enclosed living room with linear fireplace',
        'Chef’s show-kitchen & selected cellar pantry',
        'Deck with 6-seat dining table & custom linen daybeds',
      ],
    },
    highlights: {
      es: ['Cena privada de mariscos preparada por chef', 'Paseo privado en lancha a la bahía', 'Sesión de masajes de cortesía'],
      en: ['Private in-villa seafood dinner by resident chef', 'Private speedboat bay tour', 'Complimentary 60-min massage ritual'],
    },
    floorplanNote: {
      es: 'Dos alas privadas · 160 m² interiores + 100 m² de deck panorámico.',
      en: 'Dual secluded wings · 160 m² interior + 100 m² panoramic ocean deck.',
    },
  },
  {
    id: 'imperial-sanctuary-residence',
    category: 'master',
    name: {
      es: 'Gran Residencia Imperial del Santuario',
      en: 'The Grand Imperial Estate',
    },
    tagline: {
      es: 'La máxima expresión de lujo discreto y privacidad en Sudamérica',
      en: 'The definitive expression of discreet architectural luxury in South America',
    },
    description: {
      es: 'Un complejo residencial privado compuesto por tres pabellones interconectados por senderos de travertino y agua. Cuenta con piscina olímpica privada de 25 m, helipuerto privado en dunas, spa privado interior con sauna seco, sala de proyecciones y host dedicado 24/7.',
      en: 'A private residential compound of three standalone pavilions joined by travertine and shallow water paths. Includes an Olympic-grade 25m private pool, private dune helipad, private in-suite spa with dry sauna, screening lounge, and dedicated 24/7 butler staff.',
    },
    areaSqM: 520,
    guestsMax: 8,
    bedrooms: 4,
    nightlyRateUsd: 2600,
    heroImage:
      'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1600&q=85',
    gallery: [
      'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1200&q=85',
      'https://images.unsplash.com/photo-1512918728675-ed5a9ecdebfd?auto=format&fit=crop&w=1200&q=85',
      'https://images.unsplash.com/photo-1613490493576-7fde63acd811?auto=format&fit=crop&w=1200&q=85',
    ],
    features: {
      es: [
        'Piscina de nado privado de 25 metros temperada a 30°C',
        '4 master suites con jardines privados y tinas de piedra',
        'Pabellón de spa privado con sauna seco y vapor',
        'Helipuerto privado y traslado VIP incluido',
        'Chef ejecutivo y sommelier privados a disposición',
      ],
      en: [
        'Olympic-length 25-meter private pool heated to 30°C',
        '4 master suites with enclosed private courtyards and stone tubs',
        'Private wellness wing featuring dry cedar sauna and steam room',
        'Dedicated private helipad and luxury limousine service',
        'Full executive chef & personal sommelier at your command',
      ],
    },
    highlights: {
      es: ['Menú degustación ilimitado y cava de grandes cosechas', 'Vuelo privado sobre las Líneas de Nazca', 'Servicio de concierge las 24 horas'],
      en: ['Unlimited bespoke dining and vintage reserve cellar', 'Private flight over the Nazca Lines included', '24/7 dedicated sanctuary concierge team'],
    },
    floorplanNote: {
      es: 'Tres pabellones independientes · 340 m² interiores + 180 m² de terrazas, piscina y jardines.',
      en: 'Three independent pavilions · 340 m² living quarters + 180 m² sun decks and grounds.',
    },
  },
];
