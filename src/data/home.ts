import type { Locale } from '@/lib/i18n';

type Link = { label: string; href: string };

export type HomeCopy = {
  meta: { title: string; description: string };
  announcement: { text: string; link: Link };
  hero: {
    titleWords: string[];
    titleHighlight: string;
    lead: string;
    primary: string;
    secondary: Link;
    trust: string[];
  };
  console: {
    agent: string;
    status: string;
    sender: string;
    message: string;
    attachment: string;
    steps: string[];
    reply: string;
    outputs: string[];
    replay: string;
    caption: string;
  };
  work: { title: string; lead: string; readMore: string; cta: string; ctaNote: string };
  testimonials: { title: string; note: string; more: string };
  process: { title: string; lead: string; steps: { when: string; title: string; body: string }[] };
  companies: { title: string; lead: string; more: Link };
  openSource: { title: string; lead: string; stars: string; code: string; caseStudy: string; more: Link };
  scope: { title: string; included: string[]; excluded: string[]; includedTitle: string; excludedTitle: string };
  questions: { title: string; items: { q: string; points: string[] }[] };
  guarantee: { stampTop: string; stampBottom: string; title: string; body: string; cta: string };
  about: {
    title: string;
    paragraphs: string[];
    facts: { k: string; v: string }[];
    teamsLabel: string;
    teams: string[];
    cv: string;
    video: string;
    videoNote: string;
    more: Link;
  };
  posts: { title: string; all: Link };
  faq: { title: string; lead: string; leadLink: string; items: { q: string; a: string }[] };
  contact: {
    title: string;
    lead: string;
    callPrompt: string;
    callCta: string;
    points: string[];
    labels: { name: string; email: string; message: string; send: string; sending: string };
    placeholders: { name: string; email: string; message: string };
    errors: { name: string; email: string; message: string; network: string };
    consent: string;
    successTitle: string;
    successBody: string;
    emailPrompt: string;
  };
  close: { title: string; body: string; cta: string };
  sticky: { title: string; note: string; cta: string };
};

const en: HomeCopy = {
  meta: {
    title: 'Miguel Muñoz | AI Integration Engineer for LLM Agents',
    description:
      'I build LLM agents, RAG and automation inside the CRM, WhatsApp and internal tools you already use. 15+ AI systems in production. Free discovery call.',
  },
  announcement: {
    text: 'HágaleCRM is now open source and free to use.',
    link: { label: 'See the code', href: '/open-source/hagalecrm' },
  },
  hero: {
    titleWords: ['AI', 'agents', 'that', 'work', 'inside', 'the', 'systems'],
    titleHighlight: 'you already run.',
    lead: 'I build LLM agents, RAG and automations that run in production inside your CRM, WhatsApp, accounting and internal tools. One engineer for the whole stack, from the agent to the backend.',
    primary: 'Book a free discovery call',
    secondary: { label: 'See it running', href: '#work' },
    trust: ['15+ AI systems in production', '10,000+ operations a day', 'Reviewed on Upwork, Google and LinkedIn'],
  },
  console: {
    agent: 'finance-agent',
    status: 'Live',
    sender: 'Field team, on WhatsApp',
    message: 'Receipt from today, materials for the Mesa job',
    attachment: 'receipt.jpg',
    steps: ['Read the receipt, $1,284.60', 'Classified as Materials', 'Matched to the Mesa project budget', 'Logged in QuickBooks and Sheets'],
    reply: 'Logged. $1,284.60 to Materials. The Mesa job is at 62% of its materials budget.',
    outputs: ['QuickBooks, expense 4821', 'Google Sheets, row 318'],
    replay: 'Replay',
    caption: 'Illustrative run written for this page. Client data stays private.',
  },
  work: {
    title: 'Three systems, running right now.',
    lead: 'Production systems on real company data. Client names stay private. The numbers do not.',
    readMore: 'Read how it works',
    cta: 'I want something like this',
    ctaNote: 'Free discovery call. Every service comes with a guarantee.',
  },
  testimonials: {
    title: 'What clients say.',
    note: 'Excerpts from client reviews on Upwork, Google and LinkedIn.',
    more: 'More client reviews',
  },
  process: {
    title: 'How a project runs.',
    lead: 'Three steps. Each one hands you something concrete before the next one starts.',
    steps: [
      {
        when: 'Day 1',
        title: 'Free discovery call',
        body: 'Thirty minutes to map the process and the systems involved. You leave with an honest read on fit and approach.',
      },
      {
        when: 'Weeks 1 to 6',
        title: 'First version on your real data',
        body: 'A scoped first version running on your actual systems, refined around what the real workflow reveals.',
      },
      {
        when: 'Handoff',
        title: 'Documented, and yours',
        body: 'Full documentation and a clean handoff, so your team can keep improving it without depending on me.',
      },
    ],
  },
  companies: {
    title: 'Companies I run.',
    lead: 'Besides client work, I run three companies. Each one runs on the same kind of systems I build for clients.',
    more: { label: 'More about the companies', href: '/companies' },
  },
  openSource: {
    title: 'Built in public.',
    lead: 'Two products I build in the open. MIT licensed, free to use, and the code is yours to read.',
    stars: 'stars on GitHub',
    code: 'Code on GitHub',
    caseStudy: 'How it is built',
    more: { label: 'Everything I publish', href: '/open-source' },
  },
  scope: {
    title: 'What you get, and what you don’t.',
    includedTitle: 'You get',
    excludedTitle: 'You don’t get',
    included: [
      'A system running on your real data, not a demo',
      'Validation, deduplication and error handling from day one',
      'Documentation and a clean handoff',
      'The same engineer from the call to production',
      'English or Spanish, your choice',
    ],
    excluded: [
      'A prototype that never ships',
      'Lock in. The code and the accounts are yours',
      'Generic chatbot templates with your logo on top',
      'Mass messaging or cold WhatsApp blasts',
      'Promises about results the data cannot back',
    ],
  },
  questions: {
    title: 'The two questions everyone asks.',
    items: [
      {
        q: 'How much does it cost?',
        points: [
          'There is no public rate, because no two systems are the same.',
          'After the free discovery call you get a written quote, hourly or fixed price depending on the work.',
          'Nothing starts and nothing is charged until you approve it.',
        ],
      },
      {
        q: 'Who owns what I pay for?',
        points: [
          'You do. The code, the accounts and the data stay in your name.',
          'Every project ends with documentation your team can follow.',
          'If you want me to keep running it, that is an option, never a requirement.',
        ],
      },
    ],
  },
  guarantee: {
    stampTop: 'Free',
    stampBottom: 'discovery call',
    title: 'Every service comes with a guarantee.',
    body: 'Start with a free discovery call. You leave with an honest read on fit and approach, and we agree on the guarantee for your project before you commit to anything.',
    cta: 'Book the free call',
  },
  about: {
    title: 'I’m Miguel.',
    paragraphs: [
      'AI Integration Engineer. Since 2021 I have shipped 15+ AI systems that handle 10,000+ operations a day, embedded in the CRMs, chat channels and internal tools companies already run on.',
      'I own the whole stack around the AI: Go and Node.js backends, Next.js frontends and the agents themselves. One engineer, no handoffs and no “that’s out of scope.”',
    ],
    facts: [
      { k: 'Based in', v: 'Medellín, Colombia' },
      { k: 'Works in', v: 'English and Spanish' },
      { k: 'Languages', v: 'TypeScript, Python, Go' },
      { k: 'Education', v: 'B.Sc. Software Engineering, UNIR' },
    ],
    teamsLabel: 'Recent teams',
    teams: ['Scyllatech', 'Alpha Agent', 'Parrolabs', 'Kamay Catalizadora', 'Diey.io'],
    cv: 'Download CV (PDF)',
    video: 'Watch the 45 second intro',
    videoNote: 'How I work and who I work with',
    more: { label: 'More about me', href: '/about' },
  },
  posts: { title: 'Notes from production.', all: { label: 'All posts', href: '/blog' } },
  faq: {
    title: 'Before you ask.',
    lead: 'Anything else?',
    leadLink: 'Send me two lines',
    items: [
      {
        q: 'What kinds of projects do you take?',
        a: 'AI agents and LLM features inside existing products, RAG over company data, WhatsApp sales and support agents, MCP servers, CRM integrations, and the full stack work around them. If it has to run in production at real volume, it is in scope.',
      },
      {
        q: 'Will this be a real system or a demo?',
        a: 'A real system. The first version runs on your actual data, with validation, deduplication and error handling. It ends with documentation and a clean handoff, so your team can keep adjusting it without depending on me.',
      },
      {
        q: 'Can you work with the stack we already have?',
        a: 'Yes. That is the whole point. I work with Pipedrive, HubSpot, Apollo, ZoomInfo, WhatsApp Business API, QuickBooks, Google Sheets, Airtable and Supabase. I also join projects already in progress to extend Node.js or Next.js apps.',
      },
      {
        q: 'How is pricing set?',
        a: 'There is no public rate. After the free discovery call you get a written quote, hourly or fixed price depending on the work, and nothing starts until you approve it.',
      },
      {
        q: 'Is there a guarantee?',
        a: 'Yes. Every service I sell comes with a guarantee, and we agree on its terms for your project on the free discovery call, before you commit to anything.',
      },
      {
        q: 'How long does a project take?',
        a: 'AI agents and automations take 2 to 6 weeks. Business wide changes take 4 to 10 weeks. Startup MVPs take 4 to 12 weeks. You get a realistic estimate on the call, in English or Spanish.',
      },
    ],
  },
  contact: {
    title: 'Tell me what’s stuck.',
    lead: 'Two lines on what you want to build or automate, and where it is stuck today. I reply within 24 hours with a direct read on whether it is a fit.',
    callPrompt: 'Prefer to talk it through?',
    callCta: 'Book a free 30 minute call',
    points: ['No pitch, no commitment', 'English or Spanish'],
    labels: { name: 'Name', email: 'Work email', message: 'Your two lines', send: 'Send', sending: 'Sending' },
    placeholders: {
      name: 'Your name',
      email: 'you@company.com',
      message: 'We log every invoice by hand into QuickBooks. I want WhatsApp to do it and flag anything over budget.',
    },
    errors: {
      name: 'Add your name so I know who to reply to.',
      email: 'That email looks incomplete. Check it and try again.',
      message: 'Add a little more detail, at least one sentence.',
      network: 'The message did not go through. Try again in a moment, or email me at the address below.',
    },
    consent: 'By sending this, you agree to receive my reply and occasional follow up emails. Unsubscribe anytime.',
    successTitle: 'Got it. Talk soon.',
    successBody: 'Your message is in my inbox. Expect a reply within 24 hours.',
    emailPrompt: 'Or email me directly at',
  },
  close: {
    title: 'Put an agent to work this quarter.',
    body: 'Thirty minutes, free, in English or Spanish. You leave knowing what to build first.',
    cta: 'Book the free discovery call',
  },
  sticky: { title: 'Free discovery call', note: '30 minutes. English or Spanish.', cta: 'Book a call' },
};

const es: HomeCopy = {
  meta: {
    title: 'Miguel Muñoz | Ingeniero de integración de IA y agentes',
    description:
      'Construyo agentes de IA, RAG y automatizaciones dentro del CRM, WhatsApp y las herramientas que ya usas. 15+ sistemas en producción. Llamada gratis.',
  },
  announcement: {
    text: 'HágaleCRM ya es de código abierto y gratis.',
    link: { label: 'Ver el código', href: '/open-source/hagalecrm' },
  },
  hero: {
    titleWords: ['Agentes', 'de', 'IA', 'que', 'trabajan', 'dentro', 'de'],
    titleHighlight: 'los sistemas que ya usas.',
    lead: 'Construyo agentes con IA, RAG y automatizaciones que funcionan en producción dentro de tu CRM, WhatsApp, contabilidad y herramientas internas. Un solo ingeniero para todo el stack, del agente al backend.',
    primary: 'Agenda una llamada gratis',
    secondary: { label: 'Míralo funcionando', href: '#work' },
    trust: ['15+ sistemas de IA en producción', '10,000+ operaciones al día', 'Reseñas en Upwork, Google y LinkedIn'],
  },
  console: {
    agent: 'agente-finanzas',
    status: 'En vivo',
    sender: 'Equipo de obra, por WhatsApp',
    message: 'Factura de hoy, materiales para la obra de Mesa',
    attachment: 'factura.jpg',
    steps: ['Leyó la factura, $1,284.60', 'La clasificó como Materiales', 'La cruzó con el presupuesto de la obra', 'La registró en QuickBooks y Sheets'],
    reply: 'Listo. $1,284.60 a Materiales. La obra de Mesa va en 62% de su presupuesto de materiales.',
    outputs: ['QuickBooks, gasto 4821', 'Google Sheets, fila 318'],
    replay: 'Repetir',
    caption: 'Ejecución ilustrativa escrita para esta página. Los datos de clientes son privados.',
  },
  work: {
    title: 'Tres sistemas, funcionando ahora mismo.',
    lead: 'Sistemas en producción con datos reales de empresas. Los nombres de los clientes son privados. Los números no.',
    readMore: 'Lee cómo funciona',
    cta: 'Quiero algo así',
    ctaNote: 'Llamada de descubrimiento gratis. Todos mis servicios tienen garantía.',
  },
  testimonials: {
    title: 'Lo que dicen los clientes.',
    note: 'Fragmentos de reseñas de clientes en Upwork, Google y LinkedIn, en su idioma original.',
    more: 'Más reseñas de clientes',
  },
  process: {
    title: 'Cómo avanza un proyecto.',
    lead: 'Tres pasos. Cada uno te entrega algo concreto antes de empezar el siguiente.',
    steps: [
      {
        when: 'Día 1',
        title: 'Llamada de descubrimiento gratis',
        body: 'Treinta minutos para entender el proceso y los sistemas involucrados. Sales con una opinión honesta sobre si encaja y cómo hacerlo.',
      },
      {
        when: 'Semanas 1 a 6',
        title: 'Primera versión con tus datos reales',
        body: 'Una primera versión acotada funcionando en tus sistemas, ajustada a lo que muestra el flujo de trabajo real.',
      },
      {
        when: 'Entrega',
        title: 'Documentado, y tuyo',
        body: 'Documentación completa y una entrega limpia, para que tu equipo lo siga mejorando sin depender de mí.',
      },
    ],
  },
  companies: {
    title: 'Empresas que dirijo.',
    lead: 'Además del trabajo con clientes, dirijo tres empresas. Cada una funciona con el mismo tipo de sistemas que construyo para mis clientes.',
    more: { label: 'Más sobre las empresas', href: '/companies' },
  },
  openSource: {
    title: 'Construido en público.',
    lead: 'Dos productos que construyo abiertamente. Licencia MIT, gratis para usar, y el código está ahí para que lo leas.',
    stars: 'estrellas en GitHub',
    code: 'Código en GitHub',
    caseStudy: 'Cómo está construido',
    more: { label: 'Todo lo que publico', href: '/open-source' },
  },
  scope: {
    title: 'Lo que recibes, y lo que no.',
    includedTitle: 'Recibes',
    excludedTitle: 'No recibes',
    included: [
      'Un sistema funcionando con tus datos reales, no una demo',
      'Validación, deduplicación y manejo de errores desde el día uno',
      'Documentación y una entrega limpia',
      'El mismo ingeniero desde la llamada hasta producción',
      'En español o en inglés, como prefieras',
    ],
    excluded: [
      'Un prototipo que nunca sale a producción',
      'Dependencia. El código y las cuentas son tuyos',
      'Plantillas genéricas de chatbot con tu logo encima',
      'Envíos masivos o mensajes en frío por WhatsApp',
      'Promesas de resultados que los datos no respaldan',
    ],
  },
  questions: {
    title: 'Las dos preguntas que todos me hacen.',
    items: [
      {
        q: '¿Cuánto cuesta?',
        points: [
          'No hay una tarifa pública, porque no hay dos sistemas iguales.',
          'Después de la llamada de descubrimiento gratis recibes una cotización por escrito, por horas o a precio fijo según el trabajo.',
          'Nada empieza y nada se cobra hasta que lo apruebes.',
        ],
      },
      {
        q: '¿De quién es lo que pago?',
        points: [
          'Tuyo. El código, las cuentas y los datos quedan a tu nombre.',
          'Cada proyecto termina con documentación que tu equipo puede seguir.',
          'Si quieres que yo lo siga operando, es una opción, nunca una obligación.',
        ],
      },
    ],
  },
  guarantee: {
    stampTop: 'Gratis',
    stampBottom: 'llamada inicial',
    title: 'Todos mis servicios tienen garantía.',
    body: 'Empieza con una llamada de descubrimiento gratis. Sales con una opinión honesta sobre si encaja y cómo hacerlo, y acordamos la garantía de tu proyecto antes de que te comprometas con nada.',
    cta: 'Agenda la llamada gratis',
  },
  about: {
    title: 'Soy Miguel.',
    paragraphs: [
      'Ingeniero de integración de IA. Desde 2021 he puesto en producción más de 15 sistemas de IA que manejan más de 10,000 operaciones al día, dentro de los CRM, canales de chat y herramientas internas que las empresas ya usan.',
      'Me encargo de todo el stack alrededor de la IA: backends en Go y Node.js, frontends en Next.js y los agentes. Un solo ingeniero, sin pasar el trabajo de mano en mano y sin “eso no está en el alcance”.',
    ],
    facts: [
      { k: 'Vivo en', v: 'Medellín, Colombia' },
      { k: 'Trabajo en', v: 'Español e inglés' },
      { k: 'Lenguajes', v: 'TypeScript, Python, Go' },
      { k: 'Estudios', v: 'Ingeniería de Software, UNIR' },
    ],
    teamsLabel: 'Equipos recientes',
    teams: ['Scyllatech', 'Alpha Agent', 'Parrolabs', 'Kamay Catalizadora', 'Diey.io'],
    cv: 'Descargar hoja de vida (PDF)',
    video: 'Mira la presentación de 45 segundos',
    videoNote: 'Cómo trabajo y con quién',
    more: { label: 'Más sobre mí', href: '/about' },
  },
  posts: { title: 'Notas desde producción.', all: { label: 'Todos los artículos', href: '/blog' } },
  faq: {
    title: 'Antes de que preguntes.',
    lead: '¿Algo más?',
    leadLink: 'Escríbeme dos líneas',
    items: [
      {
        q: '¿Qué tipo de proyectos tomas?',
        a: 'Agentes de IA y funciones con LLM dentro de productos existentes, RAG sobre datos de la empresa, agentes de ventas y soporte en WhatsApp, servidores MCP, integraciones con CRM y todo el desarrollo alrededor. Si tiene que funcionar en producción con volumen real, está dentro del alcance.',
      },
      {
        q: '¿Va a ser un sistema real o una demo?',
        a: 'Un sistema real. La primera versión funciona con tus datos reales, con validación, deduplicación y manejo de errores. Termina con documentación y una entrega limpia, para que tu equipo lo pueda ajustar sin depender de mí.',
      },
      {
        q: '¿Puedes trabajar con las herramientas que ya tenemos?',
        a: 'Sí, de eso se trata. Trabajo con Pipedrive, HubSpot, Apollo, ZoomInfo, WhatsApp Business API, QuickBooks, Google Sheets, Airtable y Supabase. También me sumo a proyectos en curso para ampliar apps en Node.js o Next.js.',
      },
      {
        q: '¿Cómo se define el precio?',
        a: 'No hay una tarifa pública. Después de la llamada de descubrimiento gratis recibes una cotización por escrito, por horas o a precio fijo según el trabajo, y nada empieza hasta que la apruebes.',
      },
      {
        q: '¿Hay garantía?',
        a: 'Sí. Todos mis servicios tienen garantía, y acordamos sus condiciones para tu proyecto en la llamada de descubrimiento gratis, antes de que te comprometas con nada.',
      },
      {
        q: '¿Cuánto tarda un proyecto?',
        a: 'Los agentes y automatizaciones toman de 2 a 6 semanas. Los cambios en toda la empresa, de 4 a 10 semanas. Los MVP de startups, de 4 a 12 semanas. En la llamada recibes un estimado realista.',
      },
    ],
  },
  contact: {
    title: 'Cuéntame qué está trabado.',
    lead: 'Dos líneas sobre lo que quieres construir o automatizar, y dónde está trabado hoy. Te respondo en menos de 24 horas con una opinión directa sobre si encaja.',
    callPrompt: '¿Prefieres hablarlo?',
    callCta: 'Agenda una llamada gratis de 30 minutos',
    points: ['Sin presión, sin compromiso', 'En español o en inglés'],
    labels: { name: 'Nombre', email: 'Correo de trabajo', message: 'Tus dos líneas', send: 'Enviar', sending: 'Enviando' },
    placeholders: {
      name: 'Tu nombre',
      email: 'tu@empresa.com',
      message: 'Registramos cada factura a mano en QuickBooks. Quiero que WhatsApp lo haga y avise lo que pase del presupuesto.',
    },
    errors: {
      name: 'Escribe tu nombre para saber a quién responderle.',
      email: 'Ese correo parece incompleto. Revísalo e inténtalo de nuevo.',
      message: 'Agrega un poco más de detalle, al menos una frase.',
      network: 'El mensaje no se envió. Inténtalo de nuevo en un momento, o escríbeme al correo de abajo.',
    },
    consent: 'Al enviar esto aceptas recibir mi respuesta y algunos correos de seguimiento. Puedes darte de baja cuando quieras.',
    successTitle: 'Recibido. Hablamos pronto.',
    successBody: 'Tu mensaje ya está en mi bandeja. Te respondo en menos de 24 horas.',
    emailPrompt: 'O escríbeme directamente a',
  },
  close: {
    title: 'Pon un agente a trabajar este trimestre.',
    body: 'Treinta minutos, gratis, en español o en inglés. Sales sabiendo qué construir primero.',
    cta: 'Agenda la llamada gratis',
  },
  sticky: { title: 'Llamada de descubrimiento gratis', note: '30 minutos. En español o en inglés.', cta: 'Agendar' },
};

const copy: Record<Locale, HomeCopy> = { en, es };

export const homeCopyFor = (locale: Locale) => copy[locale];
