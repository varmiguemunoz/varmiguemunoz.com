export const SITE_URL = 'https://www.varmiguemunoz.com';

export const CAL_LINK = 'https://calendar.app.google/xEg68kiB9HdDzMvv7';

export const CONTACT_EMAIL = 'varmiguemunoz@gmail.com';

const LEAD_FORM_URLS = {
  en: 'https://app.dforms.ai/9vq82d/f/varmiguemunoz-contact-en',
  es: 'https://app.dforms.ai/9vq82d/f/varmiguemunoz-contacto-es',
};

export const leadFormUrl = (locale: 'en' | 'es') => LEAD_FORM_URLS[locale];

export const PERSON = {
  name: 'Miguel Angel Muñoz',
  shortName: 'Miguel Muñoz',
  handle: 'varmiguemunoz',
  jobTitle: 'AI Integration Engineer',
  avatar: '/avatar.webp',
  company: 'Bloomilite LLC',
};

export const SOCIAL = [
  { name: 'GitHub', url: 'https://github.com/varmiguemunoz' },
  { name: 'LinkedIn', url: 'https://www.linkedin.com/in/varmiguemunoz/' },
  { name: 'Upwork', url: 'https://www.upwork.com/freelancers/~01c50c885bdb2a6b44' },
];

export const DEFAULT_DESCRIPTION =
  'I build LLM agents, RAG and automation inside the CRM, WhatsApp and internal tools you already use. 15+ AI systems running in production.';

export const absoluteUrl = (path: string) => `${SITE_URL}${path === '/' ? '' : path}`;

export const withUtm = (url: string, campaign: string) =>
  `${url}?utm_source=varmiguemunoz&utm_medium=referral&utm_campaign=${campaign}`;

export const ogImagePath = (locale: 'en' | 'es', name: string) => (locale === 'en' ? `/og/${name}.jpg` : `/og/es/${name}.jpg`);
