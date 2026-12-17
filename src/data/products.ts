/** Fichas de los dos cultivos. Fuente única para inicio, /productos y /productos/[cultivo]. */
import type { ImageKey } from '../lib/media';

export interface Product {
  slug: 'palta-hass' | 'uva-allison';
  name: string;
  kind: string;
  tagline: string;
  short: string;
  lead: string;
  story: string;
  cutout: string;
  imageKey: ImageKey;
  season: string;
  seasonStart: number; // mes 0-11
  seasonEnd: number;
  fundos: string[];
  accent: 'olive' | 'grape';
  highlights: { label: string; value: string }[];
  specs: { label: string; value: string }[];
  steps: { title: string; text: string }[];
  notes: string[];
}

export const products: Product[] = [
  {
    slug: 'palta-hass',
    name: 'Palta Hass',
    kind: 'Palta de exportación',
    tagline: 'Pulpa cremosa, sabor equilibrado',
    short: 'Piel rugosa que oscurece al madurar y pulpa cremosa. Cosechada en su punto de materia seca para los mercados más exigentes.',
    lead: 'Piel rugosa que oscurece al madurar, pulpa cremosa y sabor equilibrado. El fruto se cosecha en los fundos Don Jorge y sale hacia Europa, Estados Unidos y Asia.',
    story: 'La Hass se distingue por su piel morado oscuro al madurar, su pulpa verde intenso y su textura untuosa. En Don Jorge 3 el huerto es solo de palta. En Don Jorge 1 y 2 comparte campo con la uva de mesa, con el mismo seguimiento de riego, sanidad y cosecha.',
    cutout: '/images/palta-hass.png',
    imageKey: 'palta',
    season: 'Abril – Agosto',
    seasonStart: 3,
    seasonEnd: 7,
    fundos: ['Don Jorge 1', 'Don Jorge 2', 'Don Jorge 3'],
    accent: 'olive',
    highlights: [
      { label: 'Cosecha', value: 'Abr – Ago' },
      { label: 'Calibres', value: '12 a 24' },
      { label: 'Textura', value: 'Cremosa' },
      { label: 'Mercados', value: 'UE · EE.UU. · Asia' }
    ],
    specs: [
      { label: 'Variedad', value: 'Hass Premium' },
      { label: 'Origen', value: 'La Libertad, Perú' },
      { label: 'Cosecha', value: 'Abril – Agosto' },
      { label: 'Textura', value: 'Cremosa, untuosa' },
      { label: 'Calibres', value: '12, 14, 16, 18, 20, 22, 24' },
      { label: 'Destino', value: 'Europa, EE.UU., Asia' },
      { label: 'Labor', value: 'Cosecha manual' },
      { label: 'Fundos', value: 'Don Jorge 1, 2 y 3' }
    ],
    steps: [
      { title: 'Huerto', text: 'Plantas en terrenos preparados, con riego por goteo y monitoreo de humedad.' },
      { title: 'Cosecha', text: 'Corte manual entre abril y agosto, cuando el fruto alcanza materia seca y calibre de exportación.' },
      { title: 'Selección', text: 'Clasificación por calibres 12 a 24 y revisión de piel, firmeza y sanidad.' },
      { title: 'Exportación', text: 'Cadena de frío y trazabilidad desde el fundo hasta el destino.' }
    ],
    notes: ['Omega 3 y 6', 'Más de 20 vitaminas y minerales', 'Alto contenido de fibra', 'Grasas monoinsaturadas']
  },
  {
    slug: 'uva-allison',
    name: 'Uva Allison',
    kind: 'Uva de mesa',
    tagline: 'Grano crujiente, dulzor alto',
    short: 'Racimos uniformes, grano crujiente y sin semilla. Selección manual, racimo por racimo, con frío desde el fundo.',
    lead: 'Grano crujiente, sin semilla y de dulzor alto. El racimo se cosecha a mano en Don Jorge 1 y 2 y se prepara para exportación.',
    story: 'La Allison se corta en el punto de maduración para conservar firmeza, color uniforme y brix alto. El equipo revisa racimo por racimo, con frío desde el fundo hasta el puerto.',
    cutout: '/images/uva-allison.png',
    imageKey: 'uva',
    season: 'Enero – Abril',
    seasonStart: 0,
    seasonEnd: 3,
    fundos: ['Don Jorge 1', 'Don Jorge 2'],
    accent: 'grape',
    highlights: [
      { label: 'Cosecha', value: 'Ene – Abr' },
      { label: 'Carácter', value: 'Sin semilla' },
      { label: 'Textura', value: 'Crujiente' },
      { label: 'Mercados', value: 'UE · EE.UU. · Asia' }
    ],
    specs: [
      { label: 'Variedad', value: 'Allison' },
      { label: 'Origen', value: 'La Libertad, Perú' },
      { label: 'Cosecha', value: 'Enero – Abril' },
      { label: 'Textura', value: 'Crujiente y firme' },
      { label: 'Carácter', value: 'Sin semilla' },
      { label: 'Dulzor', value: 'Brix alto' },
      { label: 'Destino', value: 'Europa, EE.UU., Asia' },
      { label: 'Fundos', value: 'Don Jorge 1 y 2' }
    ],
    steps: [
      { title: 'Viñedo', text: 'Conducción del parrón, riego tecnificado y seguimiento fenológico en cada campaña.' },
      { title: 'Cosecha', text: 'Selección manual de enero a abril, con control de brix, color y firmeza del grano.' },
      { title: 'Selección', text: 'Revisión racimo por racimo para conservar color, firmeza y dulzor uniformes.' },
      { title: 'Exportación', text: 'Pre-enfriamiento y envío a Europa, Estados Unidos y Asia con lote trazable.' }
    ],
    notes: ['Antioxidantes naturales', 'Resveratrol en la piel', 'Vitaminas K, C y B6', 'Energía natural']
  }
];

export const months = ['Ene', 'Feb', 'Mar', 'Abr', 'May', 'Jun', 'Jul', 'Ago', 'Sep', 'Oct', 'Nov', 'Dic'];

export function seasonCells(p: Product) {
  return months.map((m, i) => ({
    month: m,
    active: i >= p.seasonStart && i <= p.seasonEnd,
    first: i === p.seasonStart,
    last: i === p.seasonEnd
  }));
}
