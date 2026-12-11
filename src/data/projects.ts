import type { Locale } from '@/lib/i18n';

export type Project = {
  name: string;
  line: string;
  metric: string;
  body: string[];
  stack: string[];
  link?: { label: string; href: string };
};

const projectsEn: Project[] = [
  {
    name: 'Daylios',
    line: 'An AI native business manager that Claude runs through MCP',
    metric: 'Used daily to run my consultancy',
    body: [
      'It began as a task manager and became the system I run my consultancy on. Every record is exposed through an MCP server, so Claude always has current context on my work and can act on it.',
      'Projects, tasks, clients and a daily plan. Meetings recorded, transcribed and summarized with action items. Lead intake by webhook with tag based routing.',
    ],
    stack: ['MCP', 'Claude', 'SQLite', 'Resend', 'Webhooks'],
    link: { label: 'How I built it', href: '/blog/mcp-server-claude-runs-my-business' },
  },
  {
    name: 'Automated Lead Generation System',
    line: 'Content, outreach and email nurture running as one system',
    metric: '70,000+ monthly views',
    body: [
      'Publishes text and video to YouTube, Instagram, X and LinkedIn, runs outreach, then nurtures leads by email until they book a meeting.',
      'An AI agent connected to email and LinkedIn answers questions along the way.',
    ],
    stack: ['Phantombuster', 'Zapier', 'n8n', 'GoHighLevel', 'LLM agents'],
  },
  {
    name: 'Lanatecuenta',
    line: 'A personal finance app where expenses log themselves',
    metric: 'Voice and Apple Pay capture',
    body: [
      'Log an expense by voice, or let Apple Pay automations capture it. AI sorts every expense into categories and tags and keeps a full history. No typing required.',
    ],
    stack: ['iOS', 'Speech to text', 'AI classification', 'Apple Pay automations'],
  },
  {
    name: 'TaoFlow',
    line: 'An AI wellness and ritual platform, on iOS and the web',
    metric: 'End to end for a client',
    body: [
      'A Daily Flow Coach, generated audio for guided sessions and a Flow Identity Map with a journal. A memory layer built with LangChain lets the experience adapt to each user instead of starting from zero.',
      'Product and technical design, full stack development, AI integration and App Store delivery.',
    ],
    stack: ['iOS', 'Web', 'LangChain', 'LLM agents', 'Generated audio'],
  },
  {
    name: 'AI Tutor Agent',
    line: 'Teaches trading from a curated, private knowledge base',
    metric: 'RAG over course material',
    body: [
      'Answers from a private knowledge base, so explanations stay consistent with the course instead of drifting into generic internet answers. An educational tool, not a financial advisor.',
    ],
    stack: ['LLM agent', 'RAG', 'Private knowledge base'],
    link: { label: 'What I learned about RAG', href: '/blog/rag-over-company-data-production' },
  },
];

const projectsEs: Project[] = [
  {
    name: 'Daylios',
    line: 'Un gestor de negocio nativo de IA que Claude maneja a través de MCP',
    metric: 'Lo uso todos los días para manejar mi consultoría',
    body: [
      'Empezó como un gestor de tareas y se convirtió en el sistema con el que manejo mi consultoría. Cada registro está expuesto a través de un servidor MCP, así que Claude siempre tiene el contexto actual de mi trabajo y puede actuar sobre él.',
      'Proyectos, tareas, clientes y un plan diario. Reuniones grabadas, transcritas y resumidas con tareas pendientes. Entrada de leads por webhook con asignación por etiquetas.',
    ],
    stack: ['MCP', 'Claude', 'SQLite', 'Resend', 'Webhooks'],
    link: { label: 'Cómo lo construí', href: '/blog/mcp-server-claude-runs-my-business' },
  },
  {
    name: 'Sistema automatizado de generación de leads',
    line: 'Contenido, prospección y nutrición por correo funcionando como un solo sistema',
    metric: 'Más de 70,000 vistas al mes',
    body: [
      'Publica texto y video en YouTube, Instagram, X y LinkedIn, hace prospección y luego nutre a los leads por correo hasta que agendan una reunión.',
      'Un agente de IA conectado al correo y a LinkedIn responde preguntas en el camino.',
    ],
    stack: ['Phantombuster', 'Zapier', 'n8n', 'GoHighLevel', 'Agentes LLM'],
  },
  {
    name: 'Lanatecuenta',
    line: 'Una app de finanzas personales donde los gastos se registran solos',
    metric: 'Captura por voz y Apple Pay',
    body: [
      'Registra un gasto por voz o deja que las automatizaciones de Apple Pay lo capturen. La IA clasifica cada gasto en categorías y etiquetas y guarda el historial completo. Sin digitar nada.',
    ],
    stack: ['iOS', 'Voz a texto', 'Clasificación con IA', 'Automatizaciones de Apple Pay'],
  },
  {
    name: 'TaoFlow',
    line: 'Una plataforma de bienestar y rituales con IA, en iOS y en la web',
    metric: 'De principio a fin para un cliente',
    body: [
      'Un Daily Flow Coach, audio generado para sesiones guiadas y un Flow Identity Map con diario. Una capa de memoria construida con LangChain hace que la experiencia se adapte a cada usuario en lugar de empezar de cero.',
      'Diseño de producto y técnico, desarrollo full stack, integración de IA y entrega en la App Store.',
    ],
    stack: ['iOS', 'Web', 'LangChain', 'Agentes LLM', 'Audio generado'],
  },
  {
    name: 'Agente tutor con IA',
    line: 'Enseña trading desde una base de conocimiento privada y curada',
    metric: 'RAG sobre el material del curso',
    body: [
      'Responde desde una base de conocimiento privada, así que las explicaciones se mantienen fieles al curso en lugar de irse a respuestas genéricas de internet. Es una herramienta educativa, no un asesor financiero.',
    ],
    stack: ['Agente LLM', 'RAG', 'Base de conocimiento privada'],
    link: { label: 'Lo que aprendí sobre RAG', href: '/blog/rag-over-company-data-production' },
  },
];

const projects: Record<Locale, Project[]> = { en: projectsEn, es: projectsEs };

export const projectsFor = (locale: Locale) => projects[locale];
