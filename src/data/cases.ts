import type { Locale } from '@/lib/i18n';

export type FlagshipCase = {
  id: string;
  value: string;
  label: string;
  name: string;
  summary: string;
  secondary: string;
  stack: string[];
  post: string;
};

const cases: Record<Locale, FlagshipCase[]> = {
  en: [
    {
      id: 'finance',
      value: '80%',
      label: 'less manual finance work',
      name: 'AI Finance Assistant on WhatsApp',
      summary:
        'The team sends a photo, a PDF or a quick message. The agent extracts the data, classifies it, reconciles the books and answers finance questions from the live numbers.',
      secondary: '35+ hours saved every week',
      stack: ['WhatsApp', 'QuickBooks', 'Google Sheets', 'LLM agents'],
      post: '/blog/whatsapp-to-quickbooks-ai-agent',
    },
    {
      id: 'whatsapp',
      value: '1,000+',
      label: 'conversations a day, in production',
      name: 'WhatsApp AI Platform for Sales and Support',
      summary:
        'Agents handle about 70% of sales and support and pass the conversation to a person only when it truly needs one. I built the platform and I still run it.',
      secondary: '45+ hours saved every week',
      stack: ['WhatsApp Business API', 'LLM agents', 'Node.js'],
      post: '/blog/whatsapp-ai-agents-production-architecture',
    },
    {
      id: 'leads',
      value: '40+ h',
      label: 'saved per week for sales',
      name: 'AI Lead Sourcing and Scoring Pipeline',
      summary:
        'Prospects come in from ZoomInfo, get enriched on the web and land in Pipedrive with the decision makers attached. The rep gets an alert the moment a lead is ready.',
      secondary: 'A CRM that stays clean on its own',
      stack: ['ZoomInfo', 'Claude', 'Pipedrive'],
      post: '/blog/ai-lead-sourcing-zoominfo-claude-pipedrive',
    },
  ],
  es: [
    {
      id: 'finance',
      value: '80%',
      label: 'menos trabajo manual en finanzas',
      name: 'Asistente financiero con IA en WhatsApp',
      summary:
        'El equipo manda una foto, un PDF o un mensaje. El agente extrae los datos, los clasifica, cuadra la contabilidad y responde preguntas con los números en vivo.',
      secondary: 'Más de 35 horas ahorradas cada semana',
      stack: ['WhatsApp', 'QuickBooks', 'Google Sheets', 'Agentes LLM'],
      post: '/blog/whatsapp-to-quickbooks-ai-agent',
    },
    {
      id: 'whatsapp',
      value: '1,000+',
      label: 'conversaciones al día, en producción',
      name: 'Plataforma de IA en WhatsApp para ventas y soporte',
      summary:
        'Los agentes resuelven cerca del 70% de las ventas y el soporte, y pasan la conversación a una persona solo cuando de verdad hace falta. Construí la plataforma y la sigo operando.',
      secondary: 'Más de 45 horas ahorradas cada semana',
      stack: ['WhatsApp Business API', 'Agentes LLM', 'Node.js'],
      post: '/blog/whatsapp-ai-agents-production-architecture',
    },
    {
      id: 'leads',
      value: '40+ h',
      label: 'ahorradas por semana en ventas',
      name: 'Pipeline de prospección y calificación con IA',
      summary:
        'Los prospectos entran desde ZoomInfo, se enriquecen en la web y llegan a Pipedrive con los decisores identificados. El vendedor recibe una alerta apenas el lead está listo.',
      secondary: 'Un CRM que se mantiene limpio solo',
      stack: ['ZoomInfo', 'Claude', 'Pipedrive'],
      post: '/blog/ai-lead-sourcing-zoominfo-claude-pipedrive',
    },
  ],
};

export const casesFor = (locale: Locale) => cases[locale];
