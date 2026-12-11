import type { Locale } from '@/lib/i18n';

const en = {
  crumbs: { home: 'Home', services: 'Services', openSource: 'Open source', blog: 'Blog', projects: 'Projects', about: 'About', companies: 'Companies' },
  bookCall: 'Book a free discovery call',
  closeLabel: 'Close',
  servicesIndex: {
    metaTitle: 'AI Integration Services: Agents and MCP | Miguel Muñoz',
    metaDescription:
      'AI automation, AI agent development, WhatsApp AI agents and MCP servers, built by one engineer and run in production on your real data.',
    title: 'AI services that',
    highlight: 'ship to production.',
    lead: 'Four ways I work with companies. Every one starts with a free discovery call, runs on your real data and comes with a guarantee.',
    startTitle: 'Where are you starting from?',
    allTitle: 'What each service includes.',
    seeService: 'See the service',
  },
  servicePage: {
    seeProof: 'See the proof',
    proofTitle: 'Running in production.',
    worksWith: 'Works with',
    talk: 'Talk through your case',
    faqTitle: 'Questions about this service.',
    readMore: 'Read more.',
  },
  openSourceIndex: {
    metaTitle: 'Open Source Projects: HágaleCRM and Sprintos | Miguel Muñoz',
    metaDescription:
      'Open source software by Miguel Muñoz: HágaleCRM, a free CRM for agencies, and Sprintos, tasks and notes with an MCP server. MIT licensed.',
    title: 'Code I publish,',
    highlight: 'free to use.',
    lead: 'Products I build in the open, MIT licensed. Use the hosted versions for free, or read the code and run it yourself.',
    productsTitle: 'Products',
    productsLead: 'Hosted, maintained, and free to use.',
    moreTitle: 'More on GitHub.',
  },
  openSourcePage: {
    code: 'Code on GitHub',
    license: 'license',
    whyTitle: 'Why it exists.',
    builtTitle: 'How it is built.',
    hireTitle: 'Need something like this inside your company?',
    hireBody: 'I build the same kind of system for clients, on their data and their tools.',
  },
  projects: {
    metaTitle: 'Projects: AI Products and Internal Tools | Miguel Muñoz',
    metaDescription:
      'More builds by Miguel Muñoz: Daylios, run by Claude through MCP, a lead generation system, Lanatecuenta, TaoFlow and an AI tutor agent.',
    title: 'More builds.',
    lead: 'Products, internal tools and client platforms. Client names stay private; what each system does does not.',
    listLabel: 'Projects',
  },
  about: {
    metaTitle: 'About Miguel Angel Muñoz, AI Integration Engineer',
    metaDescription:
      'Miguel Angel Muñoz builds LLM agents, RAG and automation that run in production. 15+ AI systems shipped since 2021, working in English and Spanish.',
  },
  companies: {
    metaTitle: 'AliMunozAdvisory, Pintoso and Bloomify | Miguel Muñoz',
    metaDescription:
      'The companies Miguel Muñoz runs: AliMunozAdvisory for US renter leads, Pintoso for AI videos and websites, Bloomify for WhatsApp AI agents.',
    title: 'Companies I run.',
    lead: 'Each company sells one clear thing and runs on the same agents, automations and funnels I build for clients. If you want to see my work operating for real, this is where it lives.',
  },
  blog: {
    metaTitle: 'Blog: AI Agents, RAG and Automation | Miguel Muñoz',
    pageTitle: (page: number) => `Blog, page ${page} | Miguel Muñoz`,
    metaDescription:
      'Notes on building AI agents, RAG, WhatsApp automation, MCP servers and Go and Node.js backends that run in production, from Miguel Angel Muñoz.',
    title: 'Notes from',
    highlight: 'production.',
    lead: 'What I learn building AI agents, automations and backends that run on real company data. Architecture, trade offs and the parts that broke.',
    read: 'Read →',
    newerPosts: 'Newer posts',
    olderPosts: 'Older posts',
    pagesLabel: 'Blog pages',
    updated: 'Updated',
    offerTitle: 'Want this running in your business?',
    offerBody:
      'I build systems like this for companies, on their real data and inside the tools they already use. Start with a free discovery call.',
    writtenBy: 'Written by',
    authorBio:
      'AI Integration Engineer. I build LLM agents, RAG and automations that run inside the CRM, WhatsApp and internal tools companies already use.',
    moreAboutMe: 'More about me',
    authorLabel: 'About the author',
    morePosts: 'More posts',
    older: 'Older',
    newer: 'Newer',
    breadcrumb: 'Breadcrumb',
    copyCode: 'Copy code',
  },
  categories: {
    'ai-tools': 'AI agents',
    'dev-tips': 'Engineering',
    'tech-stack': 'Tech stack',
    automation: 'Automation',
    'agency-workflow': 'Agency workflow',
    others: 'Notes',
  } as Record<string, string>,
  dateLocale: 'en-US',
};

type PagesCopy = typeof en;

const es: PagesCopy = {
  crumbs: { home: 'Inicio', services: 'Servicios', openSource: 'Código abierto', blog: 'Blog', projects: 'Proyectos', about: 'Sobre mí', companies: 'Empresas' },
  bookCall: 'Agenda una llamada de descubrimiento gratis',
  closeLabel: 'Cerrar',
  servicesIndex: {
    metaTitle: 'Servicios de integración de IA: agentes y MCP | Miguel Muñoz',
    metaDescription:
      'Automatización con IA, desarrollo de agentes, agentes de WhatsApp y servidores MCP, construidos por un solo ingeniero y en producción con tus datos reales.',
    title: 'Servicios de IA que',
    highlight: 'llegan a producción.',
    lead: 'Cuatro formas de trabajar conmigo. Todas empiezan con una llamada de descubrimiento gratis, funcionan con tus datos reales y tienen garantía.',
    startTitle: '¿Desde dónde arrancas?',
    allTitle: 'Lo que incluye cada servicio.',
    seeService: 'Ver el servicio',
  },
  servicePage: {
    seeProof: 'Ver las pruebas',
    proofTitle: 'Funcionando en producción.',
    worksWith: 'Funciona con',
    talk: 'Cuéntame tu caso',
    faqTitle: 'Preguntas sobre este servicio.',
    readMore: 'Para leer.',
  },
  openSourceIndex: {
    metaTitle: 'Código abierto: HágaleCRM y Sprintos | Miguel Muñoz',
    metaDescription:
      'Software de código abierto de Miguel Muñoz: HágaleCRM, un CRM gratis para agencias, y Sprintos, tareas y notas con servidor MCP. Licencia MIT.',
    title: 'Código que publico,',
    highlight: 'gratis para usar.',
    lead: 'Productos que construyo abiertamente, con licencia MIT. Usa las versiones alojadas gratis, o lee el código y córrelo tú mismo.',
    productsTitle: 'Productos',
    productsLead: 'Alojados, mantenidos y gratis.',
    moreTitle: 'Más en GitHub.',
  },
  openSourcePage: {
    code: 'Código en GitHub',
    license: 'licencia',
    whyTitle: 'Por qué existe.',
    builtTitle: 'Cómo está construido.',
    hireTitle: '¿Necesitas algo así dentro de tu empresa?',
    hireBody: 'Construyo el mismo tipo de sistema para clientes, con sus datos y sus herramientas.',
  },
  projects: {
    metaTitle: 'Proyectos de IA y herramientas internas | Miguel Muñoz',
    metaDescription:
      'Más proyectos de Miguel Muñoz: Daylios, manejado por Claude a través de MCP, un sistema de generación de leads, Lanatecuenta, TaoFlow y un tutor con IA.',
    title: 'Más proyectos.',
    lead: 'Productos, herramientas internas y plataformas de clientes. Los nombres de los clientes son privados; lo que hace cada sistema no.',
    listLabel: 'Proyectos',
  },
  about: {
    metaTitle: 'Sobre Miguel Angel Muñoz, ingeniero de integración de IA',
    metaDescription:
      'Miguel Angel Muñoz construye agentes LLM, RAG y automatizaciones que funcionan en producción. Más de 15 sistemas de IA desde 2021, en español e inglés.',
  },
  companies: {
    metaTitle: 'AliMunozAdvisory, Pintoso y Bloomify | Miguel Muñoz',
    metaDescription:
      'Las empresas de Miguel Muñoz: AliMunozAdvisory para leads de inquilinos, Pintoso para videos y sitios web, Bloomify para agentes de WhatsApp.',
    title: 'Empresas que dirijo.',
    lead: 'Cada empresa vende una sola cosa clara y funciona con los mismos agentes, automatizaciones y embudos que construyo para clientes. Si quieres ver mi trabajo operando de verdad, aquí es donde vive.',
  },
  blog: {
    metaTitle: 'Blog: agentes de IA, RAG y automatización | Miguel Muñoz',
    pageTitle: (page: number) => `Blog, página ${page} | Miguel Muñoz`,
    metaDescription:
      'Notas sobre cómo construir agentes de IA, RAG, automatización en WhatsApp, servidores MCP y backends en Go y Node.js que funcionan en producción.',
    title: 'Notas desde',
    highlight: 'producción.',
    lead: 'Lo que aprendo construyendo agentes de IA, automatizaciones y backends que funcionan con datos reales de empresas. Arquitectura, decisiones y las partes que se rompieron.',
    read: 'Leer →',
    newerPosts: 'Artículos más nuevos',
    olderPosts: 'Artículos anteriores',
    pagesLabel: 'Páginas del blog',
    updated: 'Actualizado',
    offerTitle: '¿Quieres esto funcionando en tu negocio?',
    offerBody:
      'Construyo sistemas como este para empresas, con sus datos reales y dentro de las herramientas que ya usan. Empieza con una llamada de descubrimiento gratis.',
    writtenBy: 'Escrito por',
    authorBio:
      'Ingeniero de integración de IA. Construyo agentes LLM, RAG y automatizaciones que funcionan dentro del CRM, WhatsApp y las herramientas internas que las empresas ya usan.',
    moreAboutMe: 'Más sobre mí',
    authorLabel: 'Sobre el autor',
    morePosts: 'Más artículos',
    older: 'Anterior',
    newer: 'Siguiente',
    breadcrumb: 'Ruta de navegación',
    copyCode: 'Copiar código',
  },
  categories: {
    'ai-tools': 'Agentes de IA',
    'dev-tips': 'Ingeniería',
    'tech-stack': 'Stack técnico',
    automation: 'Automatización',
    'agency-workflow': 'Agencias',
    others: 'Notas',
  },
  dateLocale: 'es-CO',
};

const copy: Record<Locale, PagesCopy> = { en, es };

export const pagesCopyFor = (locale: Locale) => copy[locale];
