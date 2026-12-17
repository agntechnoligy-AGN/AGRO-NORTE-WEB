import type { ImageKey } from '../lib/media';

export interface NewsItem {
  tag: string;
  date: string;
  title: string;
  excerpt: string;
  imageKey: ImageKey;
}

/** Noticias del sitio existente. PENDIENTE: confirmar con la empresa antes de publicar. */
export const news: NewsItem[] = [
  {
    tag: 'Campaña',
    date: '15 Marzo, 2026',
    title: 'Inicio de campaña de palta Hass 2026',
    excerpt: 'Comenzamos una nueva temporada de palta Hass con un manejo agronómico preciso en los fundos Don Jorge.',
    imageKey: 'newsPalta'
  },
  {
    tag: 'Exportación',
    date: '28 Enero, 2026',
    title: 'Comenzamos nuestra campaña de uva de exportación',
    excerpt: 'Las primeras cajas de uva Allison se preparan para sus mercados de destino con cadena de frío desde el fundo.',
    imageKey: 'newsUva'
  },
  {
    tag: 'Innovación',
    date: '10 Enero, 2026',
    title: 'Monitoreo digital en el fundo',
    excerpt: 'Sumamos herramientas de monitoreo para tomar decisiones más precisas sobre riego, nutrición y sanidad vegetal.',
    imageKey: 'newsTech'
  },
  {
    tag: 'Equipo',
    date: '5 Diciembre, 2025',
    title: 'Capacitación en Buenas Prácticas Agrícolas',
    excerpt: 'Jornada de refuerzo para nuestro equipo en BPA, seguridad laboral y calidad de cosecha.',
    imageKey: 'newsTraining'
  },
  {
    tag: 'Sostenibilidad',
    date: '18 Noviembre, 2025',
    title: 'Mejoras en nuestra red de riego',
    excerpt: 'Nuevas líneas de goteo y mejora de reservorios para optimizar el uso del agua en palta y uva.',
    imageKey: 'newsWater'
  },
  {
    tag: 'Mercados',
    date: '2 Octubre, 2025',
    title: 'Nuevos contactos comerciales',
    excerpt: 'Seguimos abriendo conversaciones con importadores interesados en fruta directa del productor.',
    imageKey: 'newsExport'
  }
];
