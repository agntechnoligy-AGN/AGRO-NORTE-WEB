/**
 * Datos de contacto en un solo lugar. Cambia aquí y se actualiza todo el sitio.
 * PENDIENTE DE CONFIRMAR: teléfono y WhatsApp parecen de ejemplo.
 */
export const company = {
  name: 'Agro Norte Corp S.A.C.',
  shortName: 'Agro Norte Corp',
  slogan: 'Cultivando un mejor futuro.',
  email: 'informes@agronortecorp.pe',
  phone: '+51 987 654 321',
  whatsapp: '51987654321',
  address: 'Fundo Agro Norte, La Libertad, Perú',
  region: 'La Libertad, Perú',
  hours: 'Lun – Vie: 8:00 – 17:00'
} as const;

export const phoneHref = `tel:${company.phone.replace(/\s/g, '')}`;
export const linkedinHref = 'https://www.linkedin.com/company/agronortecorp/';
export const whatsappHref = `https://wa.me/${company.whatsapp}`;
export const contactHref = '/contacto';

export const navLinks = [
  { name: 'Inicio', href: '/' },
  { name: 'Productos', href: '/productos' },
  { name: 'Proceso', href: '/proceso' },
  { name: 'Sostenibilidad', href: '/sostenibilidad' },
  { name: 'Fundo', href: '/fundo' },
  { name: 'Noticias', href: '/noticias' },
  { name: 'Nosotros', href: '/nosotros' }
];
