import { getMediaMap } from './db';

/** Fallbacks locales (deploy / public/images) si la BD no responde */
export const defaultImages = {
  logo: '/images/logo-agn.png',
  hero: '/images/hero-video-poster.jpg',
  headerNosotros: '/images/fundo-montana.jpg',
  headerProductos: '/images/fundo-cuadrantes.jpg',
  headerProceso: '/images/fundo-parcelas.jpg',
  headerSostenibilidad: '/images/fundo-reservorios.jpg',
  headerFundo: '/images/fundo-valle.jpg',
  headerNoticias: '/images/fundo-niebla.jpg',
  headerContacto: '/images/fundo-camino.jpg',
  orchard: '/images/fundo-huerto.jpg',
  avocadoOrchard: '/images/fundo-palto.jpg',
  vineyard: '/images/fundo-vinedo.jpg',
  farmAerial: '/images/hero-video-poster.jpg',
  greenFields: '/images/fundo-cuadrantes.jpg',
  irrigation: '/images/fundo-agua.jpg',
  tractor: '/images/fundo-campo.jpg',
  workers: '/images/fundo-parcelas.jpg',
  harvestHands: '/images/fundo-huerto.jpg',
  team: '/images/fundo-montana.jpg',
  palta: '/images/fundo-palto.jpg',
  uva: '/images/fundo-vinedo.jpg',
  crimson: '/images/fundo-vinedo.jpg',
  redGlobe: '/images/fundo-vinedo.jpg',
  superior: '/images/fundo-vinedo.jpg',
  newsPalta: '/images/fundo-palto.jpg',
  newsUva: '/images/fundo-vinedo.jpg',
  newsTech: '/images/fundo-cuadrantes.jpg',
  newsTraining: '/images/fundo-parcelas.jpg',
  newsWater: '/images/fundo-reservorios.jpg',
  newsExport: '/images/export.jpg',
  gallery1: '/images/fundo-reservorios.jpg',
  gallery2: '/images/fundo-montana.jpg',
  gallery3: '/images/fundo-huerto.jpg',
  gallery4: '/images/fundo-cuadrantes.jpg',
  gallery5: '/images/fundo-valle.jpg',
  gallery6: '/images/fundo-niebla.jpg',
  heroVideo: '/api/media/heroVideo'
} as const;

/** MP4 del hero. Vive en GitHub porque Vercel rechaza el archivo dentro del sitio. */
export const heroVideoUrl =
  'https://raw.githubusercontent.com/agntechnoligy-AGN/AGRO-NORTE-WEB/08a7eaa5ebce3a97bf10594be6c3aa117fd4ccf8/public/videos/hero-web.mp4';

/** Archivo público si Postgres no responde. Evita un 500 en /api/media. */
export function staticMediaPath(key: string): string | null {
  if (key === 'heroVideo') return heroVideoUrl;
  if (Object.prototype.hasOwnProperty.call(defaultImages, key)) {
    const url = defaultImages[key as keyof typeof defaultImages];
    if (url.startsWith('/api/')) return null;
    return url;
  }
  return null;
}

export type ImageKey = keyof typeof defaultImages;

/** Resuelve URLs desde Postgres; si falla, usa archivos del deploy */
export async function resolveImages(keys?: ImageKey[]): Promise<Record<ImageKey, string>> {
  const allKeys = (keys || Object.keys(defaultImages)) as ImageKey[];
  const fromDb = await getMediaMap(allKeys);
  const result = { ...defaultImages } as Record<ImageKey, string>;
  for (const key of allKeys) {
    if (fromDb[key]) result[key] = fromDb[key];
  }
  return result;
}

/** Compat: objeto estático para imports síncronos legacy */
export const images = defaultImages;
