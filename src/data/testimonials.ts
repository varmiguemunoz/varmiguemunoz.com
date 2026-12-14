import type { Locale } from '@/lib/i18n';

export type Platform = 'google' | 'upwork' | 'linkedin';

export type Testimonial = { quote: string; author: string; platform: Platform; context?: string };

export type FeaturedTestimonial = { quote: string; author: string; role: string };

export type ReviewItem =
  | { kind: 'quote'; testimonial: Testimonial }
  | { kind: 'stat'; figure: string; label: string; tone: 'orange' | 'mustard' }
  | { kind: 'brand'; label: string };

type ProofTiles = { systems: string; operations: string; brand: string };

export const platformLabels: Record<Platform, string> = {
  google: 'Google',
  upwork: 'Upwork',
  linkedin: 'LinkedIn',
};

const featuredEn: FeaturedTestimonial = {
  quote:
    'Miguel not only excels at the technical side of things, but also brings creativity, commitment, and vision. Qualities that make him a reliable partner and a rising leader within the digital ecosystem.',
  author: 'Mauricio Mejía Medina',
  role: 'Corporate IT Manager at Medtronic, on LinkedIn',
};

const featuredEs: FeaturedTestimonial = {
  quote:
    'Miguel no solo sobresale en lo técnico, también aporta creatividad, compromiso y visión. Cualidades que lo convierten en un aliado confiable y en un líder en ascenso dentro del ecosistema digital.',
  author: 'Mauricio Mejía Medina',
  role: 'Gerente corporativo de TI en Medtronic, en LinkedIn',
};

const testimonialsEn: Testimonial[] = [
  {
    quote:
      'He is very knowledgeable and always went above and beyond to make sure everything was functional and working. I would recommend.',
    author: 'Upwork client',
    platform: 'upwork',
    context: 'Full stack project',
  },
  {
    quote:
      'Absolutely amazing service! Projects delivered on time and on budget. Will use over and over again. Thank you!!',
    author: 'Mathis Riiber',
    platform: 'google',
  },
  {
    quote:
      'Miguel was great, really showed his level of expertise with any issues we ran into he was eager to solve it. Project came out great.',
    author: 'Upwork client',
    platform: 'upwork',
    context: 'Website update',
  },
  {
    quote:
      'He delivered high quality web development and provided constant support throughout the project. Professional, reliable, and highly recommended.',
    author: 'David',
    platform: 'google',
  },
  {
    quote:
      'Miguel is a skilled, proactive, and responsible developer; I been had a very positive experience working with him over the past several years.',
    author: 'Diego Vanegas',
    platform: 'google',
  },
  {
    quote:
      'They supported me step by step with the technical side and the design of our Website and tools. You can really feel they care about your projects.',
    author: 'Yeison Romero',
    platform: 'google',
  },
  {
    quote:
      'Excellent and impeccable work; very reliable and responsible, with a deep understanding of the clients needs.',
    author: 'cristian cbr',
    platform: 'google',
  },
  {
    quote:
      'Miguel is an amazing developer and very nice person to work with. He helped us a lot with our web application development.',
    author: 'Upwork client',
    platform: 'upwork',
    context: 'Software engineering',
  },
];

const testimonialsEs: Testimonial[] = [
  {
    quote:
      'Tiene mucho conocimiento y siempre fue más allá para asegurarse de que todo funcionara. Lo recomiendo.',
    author: 'Cliente de Upwork',
    platform: 'upwork',
    context: 'Proyecto full stack',
  },
  {
    quote:
      '¡Un servicio increíble! Proyectos entregados a tiempo y dentro del presupuesto. Lo contrataré una y otra vez. ¡¡Gracias!!',
    author: 'Mathis Riiber',
    platform: 'google',
  },
  {
    quote:
      'Miguel fue excelente. Demostró su nivel con cada problema que encontramos y siempre tuvo ganas de resolverlo. El proyecto quedó muy bien.',
    author: 'Cliente de Upwork',
    platform: 'upwork',
    context: 'Actualización de sitio web',
  },
  {
    quote:
      'Entregó un desarrollo web de alta calidad y dio soporte constante durante todo el proyecto. Profesional, confiable y muy recomendado.',
    author: 'David',
    platform: 'google',
  },
  {
    quote:
      'Miguel es un desarrollador hábil, proactivo y responsable; he tenido una experiencia muy positiva trabajando con él durante los últimos años.',
    author: 'Diego Vanegas',
    platform: 'google',
  },
  {
    quote:
      'Nos acompañaron paso a paso en la parte técnica y en el diseño de nuestro sitio web y herramientas. Se nota que de verdad les importan tus proyectos.',
    author: 'Yeison Romero',
    platform: 'google',
  },
  {
    quote:
      'Trabajo excelente e impecable; muy confiable y responsable, con un profundo entendimiento de las necesidades del cliente.',
    author: 'cristian cbr',
    platform: 'google',
  },
  {
    quote:
      'Miguel es un desarrollador increíble y una persona muy agradable para trabajar. Nos ayudó mucho con el desarrollo de nuestra aplicación web.',
    author: 'Cliente de Upwork',
    platform: 'upwork',
    context: 'Ingeniería de software',
  },
];

const proofTilesEn: ProofTiles = {
  systems: 'AI systems in production',
  operations: 'operations a day across clients',
  brand: 'varmiguemunoz',
};

const proofTilesEs: ProofTiles = {
  systems: 'sistemas de IA en producción',
  operations: 'operaciones al día entre clientes',
  brand: 'varmiguemunoz',
};

const quoteItem = (testimonial: Testimonial): ReviewItem => ({ kind: 'quote', testimonial });

const buildRows = (quotes: Testimonial[], tiles: ProofTiles): ReviewItem[][] => {
  const [first, second, third, fourth, fifth, sixth, seventh, eighth] = quotes.map(quoteItem);
  return [
    [first, { kind: 'stat', figure: '15+', label: tiles.systems, tone: 'orange' }, second, third, { kind: 'brand', label: tiles.brand }, fourth],
    [fifth, sixth, { kind: 'stat', figure: '10,000+', label: tiles.operations, tone: 'mustard' }, seventh, eighth],
  ];
};

export const featuredTestimonialFor = (locale: Locale) => (locale === 'es' ? featuredEs : featuredEn);

export const reviewRowsFor = (locale: Locale) =>
  locale === 'es' ? buildRows(testimonialsEs, proofTilesEs) : buildRows(testimonialsEn, proofTilesEn);
