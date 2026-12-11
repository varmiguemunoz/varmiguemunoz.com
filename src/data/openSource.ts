import type { Locale } from '@/lib/i18n';

export type OpenSourceProject = {
  slug: 'hagalecrm' | 'sprintos';
  name: string;
  repo: string;
  site: string;
  app: string;
  license: string;
  stack: string[];
  line: string;
  points: string[];
  appCta: string;
};

const projects: Record<Locale, OpenSourceProject[]> = {
  en: [
    {
      slug: 'hagalecrm',
      name: 'HágaleCRM',
      repo: 'varmiguemunoz/hagalecrm',
      site: 'https://www.hagalecrm.com',
      app: 'https://app.hagalecrm.com',
      license: 'MIT',
      stack: ['React', 'NestJS', 'MongoDB', 'Redis', 'Turborepo', 'Docker'],
      line: 'A free, open source CRM for agencies and teams that work leads: pipelines, teams, tasks tied to every lead, and client CRMs under one agency.',
      points: [
        'Agency accounts that create and manage a CRM per client',
        'Leads arrive by webhook from any form',
        'Roles per CRM, one login across organizations',
      ],
      appCta: 'Sign up free',
    },
    {
      slug: 'sprintos',
      name: 'Sprintos',
      repo: 'varmiguemunoz/sprintos',
      site: 'https://www.sprintos.run',
      app: 'https://app.sprintos.run',
      license: 'MIT',
      stack: ['React', 'Vite', 'Hono', 'Tauri', 'MongoDB', 'Redis', 'MCP'],
      line: 'Tasks and Markdown notes for small teams, with an MCP server so Claude, ChatGPT and Codex can run every action in the app.',
      points: [
        'Workspaces per company, board and table views',
        'Linked Markdown notes in nested folders',
        'An MCP server that exposes the whole app to AI assistants',
      ],
      appCta: 'Try it free',
    },
  ],
  es: [
    {
      slug: 'hagalecrm',
      name: 'HágaleCRM',
      repo: 'varmiguemunoz/hagalecrm',
      site: 'https://www.hagalecrm.com',
      app: 'https://app.hagalecrm.com',
      license: 'MIT',
      stack: ['React', 'NestJS', 'MongoDB', 'Redis', 'Turborepo', 'Docker'],
      line: 'Un CRM gratis y de código abierto para agencias y equipos que trabajan leads: pipelines, equipos, tareas ligadas a cada lead y CRMs de clientes bajo una misma agencia.',
      points: [
        'Cuentas de agencia que crean y administran un CRM por cliente',
        'Los leads llegan por webhook desde cualquier formulario',
        'Roles por CRM y un solo inicio de sesión entre organizaciones',
      ],
      appCta: 'Regístrate gratis',
    },
    {
      slug: 'sprintos',
      name: 'Sprintos',
      repo: 'varmiguemunoz/sprintos',
      site: 'https://www.sprintos.run',
      app: 'https://app.sprintos.run',
      license: 'MIT',
      stack: ['React', 'Vite', 'Hono', 'Tauri', 'MongoDB', 'Redis', 'MCP'],
      line: 'Tareas y notas en Markdown para equipos pequeños, con un servidor MCP para que Claude, ChatGPT y Codex ejecuten cualquier acción de la app.',
      points: [
        'Espacios de trabajo por empresa, vistas de tablero y tabla',
        'Notas en Markdown enlazadas, en carpetas anidadas',
        'Un servidor MCP que expone toda la app a los asistentes de IA',
      ],
      appCta: 'Pruébalo gratis',
    },
  ],
};

export const openSourceFor = (locale: Locale) => projects[locale];

type Repo = { name: string; repo: string; line: string };

const moreRepos: Record<Locale, Repo[]> = {
  en: [
    { name: 'tock', repo: 'varmiguemunoz/tock', line: 'A pixel art focus buddy for your Mac, with a Pomodoro timer. C and Objective-C.' },
    { name: 'vampirec', repo: 'varmiguemunoz/vampirec', line: 'A Vampire Survivors clone written in pure C with raylib.' },
    {
      name: 'javascript-backend-template',
      repo: 'varmiguemunoz/javascript-backend-template',
      line: 'A multi-tenant API template with hexagonal architecture, Fastify and PostgreSQL.',
    },
    { name: 'sprintos_terminal', repo: 'varmiguemunoz/sprintos_terminal', line: 'The original SprintOS: sprints, Kanban and GitHub sync from the terminal, written in Go.' },
  ],
  es: [
    { name: 'tock', repo: 'varmiguemunoz/tock', line: 'Un compañero en pixel art para tu Mac, con temporizador Pomodoro. C y Objective-C.' },
    { name: 'vampirec', repo: 'varmiguemunoz/vampirec', line: 'Un clon de Vampire Survivors escrito en C puro con raylib.' },
    {
      name: 'javascript-backend-template',
      repo: 'varmiguemunoz/javascript-backend-template',
      line: 'Una plantilla de API multi-tenant con arquitectura hexagonal, Fastify y PostgreSQL.',
    },
    { name: 'sprintos_terminal', repo: 'varmiguemunoz/sprintos_terminal', line: 'El SprintOS original: sprints, Kanban y sincronización con GitHub desde la terminal, escrito en Go.' },
  ],
};

export const moreReposFor = (locale: Locale) => moreRepos[locale];

export type CaseStudy = {
  metaTitle: string;
  metaDescription: string;
  story: string[];
  architecture: string[];
  why: string;
  service: string;
};

const caseStudiesEn: Record<OpenSourceProject['slug'], CaseStudy> = {
  hagalecrm: {
    metaTitle: 'HágaleCRM: Free Open Source CRM for Agencies | Miguel Muñoz',
    metaDescription:
      'How I built HágaleCRM, a free MIT licensed CRM for agencies and teams that work leads. React, NestJS, MongoDB and Redis, deployed with Docker.',
    story: [
      'HágaleCRM started as the tool I needed to run my own lead generation business: leads delivered to several client companies, each with its own sales team, and one agency view on top of all of them.',
      'Nothing on the market did that without a bill per seat and per client, so I built it and released it under the MIT license. It is free to use, with no price at all.',
    ],
    architecture: [
      'A Turborepo monorepo with a React frontend, a NestJS API and the API contracts shared in one package',
      'MongoDB for data and Redis for cache and high concurrency',
      'Every service in Docker, deployed on Railway',
      'Leads arrive by webhook from any form',
      'Transactional email through Resend',
      'Agency accounts that create and enter a CRM per client, and users who belong to several organizations with different roles',
    ],
    why: 'Agencies that sell leads should own the system their business runs on. Read the code, fork it, or use the hosted version for free.',
    service: 'ai-agent-development',
  },
  sprintos: {
    metaTitle: 'Sprintos: Open Source Tasks With MCP | Miguel Muñoz',
    metaDescription:
      'How I built Sprintos, an MIT licensed tasks and notes app with an MCP server so Claude, ChatGPT and Codex can run every action in it.',
    story: [
      'Sprintos is where my company keeps quick tasks, notes and docs, because ClickUp and Linear felt too heavy for a small team.',
      'It became a product when I added an MCP server. Now Claude, ChatGPT and Codex can create tasks, write notes and move work forward without anyone opening the app.',
    ],
    architecture: [
      'A React and Vite frontend with a Hono API on Node.js',
      'MongoDB and Redis, deployed on Railway',
      'Clerk for sign in, invitations and organizations',
      'A Tauri desktop shell that loads the hosted app',
      'A remote MCP server that exposes every action in the app',
      'Spanish and English interface',
    ],
    why: 'MIT licensed. Sign up free at app.sprintos.run, or read the code and run it yourself.',
    service: 'mcp-server-development',
  },
};

const caseStudiesEs: Record<OpenSourceProject['slug'], CaseStudy> = {
  hagalecrm: {
    metaTitle: 'HágaleCRM: CRM gratis y de código abierto | Miguel Muñoz',
    metaDescription:
      'Cómo construí HágaleCRM, un CRM gratis con licencia MIT para agencias y equipos que trabajan leads. React, NestJS, MongoDB y Redis, desplegado con Docker.',
    story: [
      'HágaleCRM empezó como la herramienta que necesitaba para manejar mi propio negocio de generación de leads: leads entregados a varias empresas cliente, cada una con su propio equipo de ventas, y una vista de agencia por encima de todas.',
      'Nada en el mercado hacía eso sin cobrar por usuario y por cliente, así que lo construí y lo publiqué con licencia MIT. Es gratis, sin ningún precio.',
    ],
    architecture: [
      'Un monorepo con Turborepo, un frontend en React, una API en NestJS y los contratos de la API compartidos en un solo paquete',
      'MongoDB para los datos y Redis para caché y alta concurrencia',
      'Cada servicio en Docker, desplegado en Railway',
      'Los leads llegan por webhook desde cualquier formulario',
      'Correos transaccionales con Resend',
      'Cuentas de agencia que crean y entran a un CRM por cliente, y usuarios que pertenecen a varias organizaciones con roles distintos',
    ],
    why: 'Las agencias que venden leads deberían ser dueñas del sistema con el que funciona su negocio. Lee el código, haz un fork o usa la versión alojada gratis.',
    service: 'ai-agent-development',
  },
  sprintos: {
    metaTitle: 'Sprintos: tareas y notas con MCP | Miguel Muñoz',
    metaDescription:
      'Cómo construí Sprintos, una app de tareas y notas con licencia MIT y un servidor MCP para que Claude, ChatGPT y Codex ejecuten cualquier acción dentro de ella.',
    story: [
      'Sprintos es donde mi empresa guarda tareas rápidas, notas y documentos, porque ClickUp y Linear se sentían demasiado pesados para un equipo pequeño.',
      'Se volvió un producto cuando le agregué un servidor MCP. Ahora Claude, ChatGPT y Codex pueden crear tareas, escribir notas y mover el trabajo sin que nadie abra la app.',
    ],
    architecture: [
      'Un frontend en React y Vite con una API en Hono sobre Node.js',
      'MongoDB y Redis, desplegados en Railway',
      'Clerk para el inicio de sesión, las invitaciones y las organizaciones',
      'Una app de escritorio con Tauri que carga la app alojada',
      'Un servidor MCP remoto que expone cada acción de la app',
      'Interfaz en español y en inglés',
    ],
    why: 'Licencia MIT. Regístrate gratis en app.sprintos.run, o lee el código y córrelo tú mismo.',
    service: 'mcp-server-development',
  },
};

const caseStudies = { en: caseStudiesEn, es: caseStudiesEs };

export const caseStudyFor = (slug: OpenSourceProject['slug'], locale: Locale) => caseStudies[locale][slug];
