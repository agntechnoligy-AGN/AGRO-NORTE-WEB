import type { ImageKey } from '../lib/media';

export interface Fundo {
  code: string;
  title: string;
  imageKey: ImageKey;
  desc: string;
  crops: ('Palta Hass' | 'Uva Allison')[];
}

/** Fundos Don Jorge. Texto tomado del sitio existente (pendiente de confirmar por la empresa). */
export const fundos: Fundo[] = [
  {
    code: 'DJ01',
    title: 'Don Jorge 1',
    imageKey: 'greenFields',
    desc: 'Campo con producción combinada de palta Hass y uva de mesa para exportación.',
    crops: ['Palta Hass', 'Uva Allison']
  },
  {
    code: 'DJ02',
    title: 'Don Jorge 2',
    imageKey: 'vineyard',
    desc: 'Segundo fundo con palta y uva, operado con el mismo estándar de calidad y trazabilidad.',
    crops: ['Palta Hass', 'Uva Allison']
  },
  {
    code: 'DJ03',
    title: 'Don Jorge 3',
    imageKey: 'avocadoOrchard',
    desc: 'Fundo dedicado exclusivamente a palta Hass, con huertos seleccionados.',
    crops: ['Palta Hass']
  }
];
