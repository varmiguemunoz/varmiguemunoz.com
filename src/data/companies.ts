import type { Locale } from '@/lib/i18n';

export type Company = {
  id: string;
  name: string;
  domain: string;
  url: string;
  market: string;
  line: string;
  sells: string[];
  price?: string;
  cta: string;
};

const companies: Record<Locale, Company[]> = {
  en: [
    {
      id: 'alimunozadvisory',
      name: 'AliMunozAdvisory',
      domain: 'alimunozadvisory.com',
      url: 'https://www.alimunozadvisory.com',
      market: 'United States, English and Spanish',
      line: 'Qualified renter leads for rental owners and property managers, plus AI consulting for companies that want agents inside their operation.',
      sells: ['Renter lead generation, Houston first', 'A person calls every lead within minutes', 'AI integration consulting'],
      cta: 'Visit AliMunozAdvisory',
    },
    {
      id: 'pintoso',
      name: 'Pintoso',
      domain: 'pintosostudio.com',
      url: 'https://www.pintosostudio.com',
      market: 'Colombia, in Spanish',
      line: 'Short AI videos for social media and five page websites for businesses that need to look good online without hiring an agency.',
      sells: ['Pintoso en Serie, short videos made with AI', 'Pintoso Web Esencial, a five page site with domain and hosting', 'Clear prices, no fine print'],
      price: 'Videos from COP 295.000, websites COP 180.000',
      cta: 'Visit Pintoso',
    },
    {
      id: 'bloomify',
      name: 'Bloomify',
      domain: 'bloomify.tech',
      url: 'https://www.bloomify.tech',
      market: 'Colombia, in Spanish',
      line: 'An AI agent that answers a business WhatsApp day and night, on the number the business already uses.',
      sells: ['Answers, takes details, books appointments', 'Hands off to a person with full context', 'Prepaid conversation packs, no monthly fee'],
      price: 'Setup COP 390.000 with a 7 day trial',
      cta: 'Visit Bloomify',
    },
  ],
  es: [
    {
      id: 'alimunozadvisory',
      name: 'AliMunozAdvisory',
      domain: 'alimunozadvisory.com',
      url: 'https://www.alimunozadvisory.com',
      market: 'Estados Unidos, en inglés y español',
      line: 'Leads calificados de inquilinos para dueños y administradores de propiedades en renta, más consultoría en IA para empresas que quieren agentes dentro de su operación.',
      sells: ['Generación de leads de inquilinos, primero en Houston', 'Una persona llama a cada lead en minutos', 'Consultoría en integración de IA'],
      cta: 'Visitar AliMunozAdvisory',
    },
    {
      id: 'pintoso',
      name: 'Pintoso',
      domain: 'pintosostudio.com',
      url: 'https://www.pintosostudio.com',
      market: 'Colombia, en español',
      line: 'Videos cortos con IA para redes sociales y sitios web de cinco páginas para negocios que quieren verse bien en internet sin contratar una agencia.',
      sells: ['Pintoso en Serie, videos cortos hechos con IA', 'Pintoso Web Esencial, sitio de cinco páginas con dominio y hosting', 'Precios claros, sin letra pequeña'],
      price: 'Videos desde $295.000, sitios web $180.000',
      cta: 'Visitar Pintoso',
    },
    {
      id: 'bloomify',
      name: 'Bloomify',
      domain: 'bloomify.tech',
      url: 'https://www.bloomify.tech',
      market: 'Colombia, en español',
      line: 'Un agente con IA que atiende el WhatsApp de tu negocio de día y de noche, en el mismo número que ya usas.',
      sells: ['Responde, toma datos y agenda citas', 'Pasa a una persona con todo el contexto', 'Paquetes de conversaciones prepagados, sin mensualidad'],
      price: 'Instalación $390.000 con 7 días de prueba',
      cta: 'Visitar Bloomify',
    },
  ],
};

export const companiesFor = (locale: Locale) => companies[locale];
