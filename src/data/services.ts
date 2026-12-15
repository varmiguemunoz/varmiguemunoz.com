import type { Locale } from '@/lib/i18n';

export type ServiceProof = { title: string; body: string; href: string; label: string };

export type Service = {
  slug: string;
  shortName: string;
  metaTitle: string;
  metaDescription: string;
  h1: string;
  highlight: string;
  lead: string;
  problemTitle: string;
  problem: string[];
  buildsTitle: string;
  builds: { name: string; body: string }[];
  proof: ServiceProof[];
  worksWith: string[];
  faqs: { q: string; a: string }[];
  related: string[];
};

const servicesEn: Service[] = [
  {
    slug: 'ai-automation',
    shortName: 'AI automation',
    metaTitle: 'AI Automation Consultant for Small Business | Miguel Muñoz',
    metaDescription:
      'AI automation consultant who builds the system, not the slide deck. WhatsApp to QuickBooks, CRM intake, reports and reconciliations running on your real data.',
    h1: 'AI automation that takes the',
    highlight: 'manual work off your team.',
    lead: 'I find the repetitive work that eats your team’s week, then build the automation that does it inside the tools you already pay for. Not a slide deck. A system running on your real data, with error handling and a clean handoff.',
    problemTitle: 'Where the hours go.',
    problem: [
      'Most small and mid size companies do not have an AI problem. They have a copy and paste problem. Receipts typed into QuickBooks by hand. Leads moved from a form to a spreadsheet to a CRM. Reports rebuilt every Monday from the same five tabs.',
      'Each of those tasks is small. Together they are a full time job nobody was hired to do. AI is useful here because it can read what a person reads, a photo of a receipt, a messy email, a PDF, and turn it into clean data in the system where it belongs.',
    ],
    buildsTitle: 'What I automate.',
    builds: [
      { name: 'Data entry from WhatsApp and email', body: 'Photos, PDFs and messages turned into records in QuickBooks, Google Sheets or your CRM, with validation before anything is written.' },
      { name: 'Reconciliations and reports', body: 'Books matched against bank and budget, alerts when a number moves too far, and the Monday report sent without anyone building it.' },
      { name: 'Lead intake and routing', body: 'Every form, ad and inbox lead enriched, deduplicated and assigned to the right person with an alert the moment it lands.' },
      { name: 'Answers over company data', body: 'Your team asks a question in plain words and gets the answer from your own documents and numbers, with the source attached.' },
    ],
    proof: [
      {
        title: '80% less manual finance work',
        body: 'A WhatsApp agent for a construction company logs receipts into QuickBooks and Google Sheets and answers finance questions from live numbers. 35+ hours saved every week.',
        href: '/blog/whatsapp-to-quickbooks-ai-agent',
        label: 'Read the case',
      },
      {
        title: '40+ hours a week back for sales',
        body: 'Lead sourcing, enrichment and CRM entry that used to take the whole team’s week now runs on its own and alerts the rep when a lead is ready.',
        href: '/blog/ai-lead-sourcing-zoominfo-claude-pipedrive',
        label: 'Read the case',
      },
    ],
    worksWith: ['QuickBooks', 'Google Sheets', 'WhatsApp Business', 'Gmail', 'Pipedrive', 'HubSpot', 'Airtable', 'n8n', 'Zapier', 'Claude', 'OpenAI'],
    faqs: [
      {
        q: 'Do I need to change the tools we use?',
        a: 'No. The automation works inside the tools you already run. If a tool cannot be connected, I tell you on the discovery call before anything is built.',
      },
      {
        q: 'What happens when the AI is not sure?',
        a: 'It does not guess. Anything below a confidence threshold goes to a person with the context attached, and every write to your systems is validated first.',
      },
      {
        q: 'How long until something is running?',
        a: 'Most automations take 2 to 6 weeks from the first call to a version running on your real data.',
      },
      {
        q: 'How is it priced?',
        a: 'After the free discovery call you get a written quote, hourly or fixed price depending on the work. Every service comes with a guarantee that we agree on before you commit.',
      },
    ],
    related: ['whatsapp-to-quickbooks-ai-agent', 'ai-lead-sourcing-zoominfo-claude-pipedrive', 'rag-over-company-data-production'],
  },
  {
    slug: 'ai-agent-development',
    shortName: 'AI agent development',
    metaTitle: 'Hire an AI Agent Developer: LLM, RAG, Tools | Miguel Muñoz',
    metaDescription:
      'Freelance AI agent developer and AI integration engineer. LLM agents with tool use, RAG over your data and Go or Node.js backends that run in production.',
    h1: 'AI agents built into',
    highlight: 'your product and your tools.',
    lead: 'You need an engineer who can take an LLM from a promising demo to a feature real users depend on. I design the agent, the tools it calls, the data it reads and the backend it runs on, and I stay accountable for it in production.',
    problemTitle: 'Why most agents stall at the demo.',
    problem: [
      'A prompt that works in a playground is the easy part. The hard part is everything around it: the tools the agent is allowed to call, the data it can see, what it does when an API fails, how you know it is getting better instead of worse.',
      'I work on that whole loop. Agents with narrow, well named tools. Retrieval that finds the right paragraph instead of the nearest one. Evaluation sets built from your real cases. Backends in Go or Node.js that keep latency low and costs predictable.',
    ],
    buildsTitle: 'What I build.',
    builds: [
      { name: 'LLM agents with tool use', body: 'Agents that read, decide and act through your APIs, with guardrails, retries and a human in the loop where it matters.' },
      { name: 'RAG over your own data', body: 'Search over documents, tickets and databases that returns grounded answers with sources, built and measured against real questions.' },
      { name: 'MCP servers', body: 'Your product exposed to Claude, ChatGPT and other assistants through the Model Context Protocol, with auth and well designed tools.' },
      { name: 'The backend around the AI', body: 'Go and Node.js services, queues and data pipelines sized for production traffic, plus the Next.js or React frontend when you need one.' },
    ],
    proof: [
      {
        title: '1,000+ conversations a day',
        body: 'A multi agent WhatsApp platform for sales and support that resolves about 70% of conversations and escalates the rest. I built it and I still run it.',
        href: '/blog/whatsapp-ai-agents-production-architecture',
        label: 'Read the architecture',
      },
      {
        title: 'Claude running a business through MCP',
        body: 'Daylios exposes projects, clients, meetings and pipeline to Claude through an MCP server, so the assistant acts on live data instead of guessing.',
        href: '/blog/mcp-server-claude-runs-my-business',
        label: 'Read how it works',
      },
    ],
    worksWith: ['Claude', 'OpenAI', 'LangChain', 'MCP', 'PostgreSQL', 'MongoDB', 'Redis', 'Node.js', 'Go', 'Python', 'Next.js', 'AWS'],
    faqs: [
      {
        q: 'Which models do you work with?',
        a: 'Mostly Claude and OpenAI models, chosen per task by quality, latency and cost. The architecture keeps the model swappable so you are not tied to one provider.',
      },
      {
        q: 'Can you join a team that already has a codebase?',
        a: 'Yes. I often extend existing Node.js, Next.js or Go projects and work inside your repository, reviews and deploy process.',
      },
      {
        q: 'How do you know the agent works?',
        a: 'Every agent ships with an evaluation set built from your real cases, logging on every tool call and a way to review what it did. Changes are measured against that set before they ship.',
      },
      {
        q: 'What about our data?',
        a: 'Your data stays in your accounts. Each tool only gets the access it needs, and we choose providers and settings that fit your privacy rules on the discovery call.',
      },
    ],
    related: ['whatsapp-ai-agents-production-architecture', 'rag-over-company-data-production', 'go-backend-why-i-switched-from-nodejs'],
  },
  {
    slug: 'whatsapp-ai-agents',
    shortName: 'WhatsApp AI agents',
    metaTitle: 'WhatsApp AI Agent and Chatbot Development | Miguel Muñoz',
    metaDescription:
      'WhatsApp AI agents that answer, qualify leads, book appointments and hand off to a person. Built on the WhatsApp Business API and connected to your CRM.',
    h1: 'WhatsApp agents that answer,',
    highlight: 'qualify and book.',
    lead: 'Your customers already write to you on WhatsApp. I build agents that answer from your own information, ask the questions your team would ask, book the appointment and pass the conversation to a person when it needs one.',
    problemTitle: 'What a WhatsApp chatbot usually gets wrong.',
    problem: [
      'Most WhatsApp bots are menus with extra steps. Press 1 for prices, press 2 for hours. People abandon them because they do not answer the actual question.',
      'An agent is different. It understands the message, looks up the answer in your catalog, policies and calendar, and replies like a person on your team would. When it reaches something it should not decide, it hands the chat to a person with the whole context, so nobody starts over.',
    ],
    buildsTitle: 'What the agent does.',
    builds: [
      { name: 'Answers from your information', body: 'Services, prices, hours, locations and policies, written once and kept current. It does not invent what is not there.' },
      { name: 'Qualifies every lead', body: 'Asks the questions your sales team would ask and saves the answers to your CRM or spreadsheet.' },
      { name: 'Books on your calendar', body: 'Offers open slots, books them and sends the reminder.' },
      { name: 'Hands off with context', body: 'Passes conversations to a person by rule or on request, with the full history attached.' },
    ],
    proof: [
      {
        title: '1,000+ conversations a day in production',
        body: 'A WhatsApp platform for sales and support where agents resolve about 70% of the work. 45+ hours saved every week.',
        href: '/blog/whatsapp-ai-agents-production-architecture',
        label: 'Read the architecture',
      },
      {
        title: 'Receipts to QuickBooks, by WhatsApp',
        body: 'A finance agent that turns photos and PDFs sent on WhatsApp into clean records and answers questions from the live books.',
        href: '/blog/whatsapp-to-quickbooks-ai-agent',
        label: 'Read the case',
      },
    ],
    worksWith: ['WhatsApp Business API', 'Google Calendar', 'HubSpot', 'Pipedrive', 'Google Sheets', 'Claude', 'OpenAI', 'Whisper'],
    faqs: [
      {
        q: 'Do you use the official WhatsApp Business API?',
        a: 'For larger brands, yes. For smaller businesses there are approved providers that connect faster. I recommend one on the discovery call based on your volume and risk.',
      },
      {
        q: 'Can it send mass messages?',
        a: 'No. The agents I build reply to people who write to you and follow WhatsApp policies. No cold blasts and no unsolicited messages.',
      },
      {
        q: 'Does it understand voice notes?',
        a: 'Yes. Voice notes are transcribed and handled like any other message.',
      },
      {
        q: 'Can the agent answer after hours and book callbacks?',
        a: 'Yes. It answers at any hour from your own information, qualifies the lead and books a callback on your sales calendar for the next business slot.',
      },
      {
        q: 'Can it give a quote or an estimate?',
        a: 'It can give an initial range calculated from your own price rules, then book the consultation. Anything that needs judgment goes to a person with the full conversation.',
      },
      {
        q: 'I run a small business in Colombia. Is there a ready made option?',
        a: 'Yes. Bloomify, one of my companies, sells a ready made WhatsApp agent for Colombian businesses with prepaid conversation packs and no monthly fee.',
      },
    ],
    related: ['whatsapp-ai-agents-production-architecture', 'whatsapp-ai-agent-for-quotes-and-estimates', 'after-hours-whatsapp-ai-agent-lead-qualification'],
  },
  {
    slug: 'mcp-server-development',
    shortName: 'MCP server development',
    metaTitle: 'MCP Server Development for Claude | Miguel Muñoz',
    metaDescription:
      'Custom MCP server development so Claude, ChatGPT and other AI assistants can read and act on your product. Tool design, auth and hosting for production.',
    h1: 'MCP servers that let Claude',
    highlight: 'work inside your product.',
    lead: 'The Model Context Protocol lets Claude, ChatGPT, Codex and other assistants use your software the way a person would. I design and build MCP servers with tools that are safe, well named and fast, and I host them for production.',
    problemTitle: 'Why an MCP server, and why built carefully.',
    problem: [
      'An MCP server turns your product into something an AI assistant can operate. Your users ask in plain words and the assistant creates the task, finds the record or updates the deal. That is a new front door to your product.',
      'It is also a new attack surface. The quality of an MCP server is in its tools: how few there are, how clearly they are named, what each one is allowed to change, and how it authenticates the person behind the assistant. That is where I spend the time.',
    ],
    buildsTitle: 'What I build.',
    builds: [
      { name: 'Tool design', body: 'A small set of tools that map to real user intents, with clear names, typed inputs and outputs the model can read.' },
      { name: 'Auth and permissions', body: 'OAuth or API keys tied to the real user, with every tool limited to what that user can already do in your app.' },
      { name: 'Hosting', body: 'Remote MCP servers deployed next to your API, with logging on every call and rate limits.' },
      { name: 'Internal MCP for your team', body: 'Your CRM, docs and dashboards available to Claude so your team works from live data instead of copy and paste.' },
    ],
    proof: [
      {
        title: 'Daylios, run by Claude',
        body: 'My own business system, where Claude reads and acts on projects, clients, meetings and pipeline through an MCP server every day.',
        href: '/blog/mcp-server-claude-runs-my-business',
        label: 'Read how it works',
      },
      {
        title: 'Sprintos, every action over MCP',
        body: 'An open source tasks and notes app whose MCP server exposes the whole product, so Claude, ChatGPT and Codex can run every action in it.',
        href: '/open-source/sprintos',
        label: 'See the project',
      },
    ],
    worksWith: ['Claude', 'ChatGPT', 'Codex', 'Model Context Protocol', 'Node.js', 'TypeScript', 'OAuth', 'PostgreSQL', 'MongoDB'],
    faqs: [
      {
        q: 'Which assistants can use the server?',
        a: 'Any client that speaks MCP. Today that includes Claude, ChatGPT, Codex, Cursor and others, through a remote server URL or a local install.',
      },
      {
        q: 'Do we need to change our API?',
        a: 'Usually not. The MCP server sits on top of your existing API. Sometimes I add one or two endpoints so a tool can do in one call what a person does in five clicks.',
      },
      {
        q: 'Is it safe to let an AI change our data?',
        a: 'Only through tools you approve, with the same permissions as the user and a log of every call. Destructive actions can require confirmation.',
      },
    ],
    related: ['mcp-server-claude-runs-my-business', 'whatsapp-ai-agents-production-architecture'],
  },
];

const startingPointsEn = [
  {
    label: 'Business owner',
    problem: 'Your team re types data between WhatsApp, spreadsheets, the CRM and accounting.',
    service: 'ai-automation',
  },
  {
    label: 'Agency or startup',
    problem: 'You need AI inside the product, built to survive real users from day one.',
    service: 'ai-agent-development',
  },
  {
    label: 'Sales and support team',
    problem: 'Customers write on WhatsApp faster than your team can answer.',
    service: 'whatsapp-ai-agents',
  },
  {
    label: 'Software company',
    problem: 'Your users want to run your product from Claude or ChatGPT.',
    service: 'mcp-server-development',
  },
];

const servicesEs: Service[] = [
  {
    slug: 'ai-automation',
    shortName: 'Automatización con IA',
    metaTitle: 'Consultor de automatización con IA para pymes | Miguel Muñoz',
    metaDescription:
      'Consultor de automatización con IA que construye el sistema, no la presentación. WhatsApp a QuickBooks, CRM, reportes y conciliaciones con tus datos reales.',
    h1: 'Automatización con IA que le quita',
    highlight: 'el trabajo manual a tu equipo.',
    lead: 'Encuentro el trabajo repetitivo que se come la semana de tu equipo y construyo la automatización que lo hace dentro de las herramientas que ya pagas. No una presentación. Un sistema funcionando con tus datos reales, con manejo de errores y una entrega limpia.',
    problemTitle: 'A dónde se van las horas.',
    problem: [
      'La mayoría de las pymes no tienen un problema de IA. Tienen un problema de copiar y pegar. Facturas digitadas a mano en QuickBooks. Leads que pasan de un formulario a una hoja de cálculo y luego al CRM. Reportes que se rehacen cada lunes con las mismas cinco pestañas.',
      'Cada tarea es pequeña. Juntas son un trabajo de tiempo completo que nadie fue contratado para hacer. La IA sirve aquí porque puede leer lo que lee una persona, la foto de una factura, un correo desordenado, un PDF, y convertirlo en datos limpios en el sistema donde deben estar.',
    ],
    buildsTitle: 'Lo que automatizo.',
    builds: [
      { name: 'Registro de datos desde WhatsApp y correo', body: 'Fotos, PDF y mensajes convertidos en registros en QuickBooks, Google Sheets o tu CRM, con validación antes de escribir cualquier cosa.' },
      { name: 'Conciliaciones y reportes', body: 'La contabilidad cruzada con el banco y el presupuesto, alertas cuando un número se sale de rango y el reporte del lunes enviado sin que nadie lo arme.' },
      { name: 'Entrada y asignación de leads', body: 'Cada lead de formularios, anuncios y correo enriquecido, sin duplicados y asignado a la persona correcta, con una alerta apenas llega.' },
      { name: 'Respuestas sobre los datos de la empresa', body: 'Tu equipo pregunta en palabras normales y recibe la respuesta desde tus propios documentos y números, con la fuente adjunta.' },
    ],
    proof: [
      {
        title: '80% menos trabajo manual en finanzas',
        body: 'Un agente de WhatsApp para una constructora registra facturas en QuickBooks y Google Sheets y responde preguntas de finanzas con los números en vivo. Más de 35 horas ahorradas cada semana.',
        href: '/blog/whatsapp-to-quickbooks-ai-agent',
        label: 'Lee el caso',
      },
      {
        title: 'Más de 40 horas a la semana de vuelta para ventas',
        body: 'La prospección, el enriquecimiento y el registro en el CRM que se comían la semana del equipo ahora funcionan solos y avisan al vendedor cuando un lead está listo.',
        href: '/blog/ai-lead-sourcing-zoominfo-claude-pipedrive',
        label: 'Lee el caso',
      },
    ],
    worksWith: ['QuickBooks', 'Google Sheets', 'WhatsApp Business', 'Gmail', 'Pipedrive', 'HubSpot', 'Airtable', 'n8n', 'Zapier', 'Claude', 'OpenAI'],
    faqs: [
      {
        q: '¿Tenemos que cambiar las herramientas que usamos?',
        a: 'No. La automatización funciona dentro de las herramientas que ya usas. Si alguna no se puede conectar, te lo digo en la llamada de descubrimiento antes de construir nada.',
      },
      {
        q: '¿Qué pasa cuando la IA no está segura?',
        a: 'No adivina. Todo lo que esté por debajo de un umbral de confianza pasa a una persona con el contexto adjunto, y cada escritura en tus sistemas se valida primero.',
      },
      {
        q: '¿En cuánto tiempo queda funcionando?',
        a: 'La mayoría de las automatizaciones toman de 2 a 6 semanas desde la primera llamada hasta una versión funcionando con tus datos reales.',
      },
      {
        q: '¿Cómo se cobra?',
        a: 'Después de la llamada de descubrimiento gratis recibes una cotización por escrito, por horas o a precio fijo según el trabajo. Todos los servicios tienen una garantía que acordamos antes de que te comprometas.',
      },
    ],
    related: ['whatsapp-to-quickbooks-ai-agent', 'ai-lead-sourcing-zoominfo-claude-pipedrive', 'rag-over-company-data-production'],
  },
  {
    slug: 'ai-agent-development',
    shortName: 'Desarrollo de agentes de IA',
    metaTitle: 'Desarrollador de agentes de IA: LLM y RAG | Miguel Muñoz',
    metaDescription:
      'Desarrollador freelance de agentes de IA. Agentes LLM con herramientas, RAG sobre tus datos y backends en Go o Node.js que funcionan en producción.',
    h1: 'Agentes de IA construidos dentro de',
    highlight: 'tu producto y tus herramientas.',
    lead: 'Necesitas un ingeniero que lleve un LLM de una demo prometedora a una función de la que dependan usuarios reales. Diseño el agente, las herramientas que llama, los datos que lee y el backend donde corre, y respondo por él en producción.',
    problemTitle: 'Por qué la mayoría de los agentes se quedan en la demo.',
    problem: [
      'Un prompt que funciona en un playground es la parte fácil. Lo difícil es todo lo que lo rodea: qué herramientas puede llamar el agente, qué datos puede ver, qué hace cuando una API falla y cómo sabes si está mejorando o empeorando.',
      'Trabajo en todo ese ciclo. Agentes con herramientas pocas y bien nombradas. Búsqueda que encuentra el párrafo correcto y no el más parecido. Sets de evaluación hechos con tus casos reales. Backends en Go o Node.js que mantienen la latencia baja y los costos predecibles.',
    ],
    buildsTitle: 'Lo que construyo.',
    builds: [
      { name: 'Agentes LLM con herramientas', body: 'Agentes que leen, deciden y actúan a través de tus APIs, con límites, reintentos y una persona en el ciclo donde importa.' },
      { name: 'RAG sobre tus propios datos', body: 'Búsqueda en documentos, tickets y bases de datos que devuelve respuestas fundamentadas con fuentes, construida y medida con preguntas reales.' },
      { name: 'Servidores MCP', body: 'Tu producto disponible para Claude, ChatGPT y otros asistentes a través del Model Context Protocol, con autenticación y herramientas bien diseñadas.' },
      { name: 'El backend alrededor de la IA', body: 'Servicios en Go y Node.js, colas y pipelines de datos dimensionados para tráfico de producción, y el frontend en Next.js o React cuando lo necesitas.' },
    ],
    proof: [
      {
        title: 'Más de 1,000 conversaciones al día',
        body: 'Una plataforma multiagente de WhatsApp para ventas y soporte que resuelve cerca del 70% de las conversaciones y escala el resto. La construí y la sigo operando.',
        href: '/blog/whatsapp-ai-agents-production-architecture',
        label: 'Lee la arquitectura',
      },
      {
        title: 'Claude manejando un negocio a través de MCP',
        body: 'Daylios le da a Claude acceso a proyectos, clientes, reuniones y pipeline a través de un servidor MCP, para que el asistente actúe con datos en vivo en lugar de adivinar.',
        href: '/blog/mcp-server-claude-runs-my-business',
        label: 'Lee cómo funciona',
      },
    ],
    worksWith: ['Claude', 'OpenAI', 'LangChain', 'MCP', 'PostgreSQL', 'MongoDB', 'Redis', 'Node.js', 'Go', 'Python', 'Next.js', 'AWS'],
    faqs: [
      {
        q: '¿Con qué modelos trabajas?',
        a: 'Sobre todo con modelos de Claude y OpenAI, elegidos por tarea según calidad, latencia y costo. La arquitectura permite cambiar de modelo para que no dependas de un solo proveedor.',
      },
      {
        q: '¿Puedes sumarte a un equipo que ya tiene código?',
        a: 'Sí. Muchas veces amplío proyectos existentes en Node.js, Next.js o Go y trabajo dentro de tu repositorio, tus revisiones y tu proceso de despliegue.',
      },
      {
        q: '¿Cómo sabes que el agente funciona?',
        a: 'Cada agente sale con un set de evaluación hecho con tus casos reales, registro de cada llamada a herramientas y una forma de revisar lo que hizo. Los cambios se miden contra ese set antes de salir.',
      },
      {
        q: '¿Qué pasa con nuestros datos?',
        a: 'Tus datos se quedan en tus cuentas. Cada herramienta recibe solo el acceso que necesita, y en la llamada de descubrimiento elegimos proveedores y configuraciones que cumplan tus reglas de privacidad.',
      },
    ],
    related: ['whatsapp-ai-agents-production-architecture', 'rag-over-company-data-production', 'go-backend-why-i-switched-from-nodejs'],
  },
  {
    slug: 'whatsapp-ai-agents',
    shortName: 'Agentes de IA para WhatsApp',
    metaTitle: 'Agentes de IA y chatbots para WhatsApp | Miguel Muñoz',
    metaDescription:
      'Agentes de IA para WhatsApp que responden, califican leads, agendan citas y pasan a una persona. Sobre la API de WhatsApp Business y conectados a tu CRM.',
    h1: 'Agentes de WhatsApp que responden,',
    highlight: 'califican y agendan.',
    lead: 'Tus clientes ya te escriben por WhatsApp. Construyo agentes que responden con tu propia información, hacen las preguntas que haría tu equipo, agendan la cita y pasan la conversación a una persona cuando hace falta.',
    problemTitle: 'Lo que un chatbot de WhatsApp suele hacer mal.',
    problem: [
      'La mayoría de los bots de WhatsApp son menús con pasos de más. Marca 1 para precios, marca 2 para horarios. La gente los abandona porque no responden la pregunta real.',
      'Un agente es distinto. Entiende el mensaje, busca la respuesta en tu catálogo, tus políticas y tu calendario, y responde como lo haría una persona de tu equipo. Cuando llega a algo que no le corresponde decidir, pasa el chat a una persona con todo el contexto, para que nadie empiece de cero.',
    ],
    buildsTitle: 'Lo que hace el agente.',
    builds: [
      { name: 'Responde con tu información', body: 'Servicios, precios, horarios, sedes y políticas, escritos una vez y siempre actualizados. No inventa lo que no está.' },
      { name: 'Califica cada lead', body: 'Hace las preguntas que haría tu equipo de ventas y guarda las respuestas en tu CRM o tu hoja de cálculo.' },
      { name: 'Agenda en tu calendario', body: 'Ofrece los espacios libres, los agenda y envía el recordatorio.' },
      { name: 'Pasa a una persona con contexto', body: 'Entrega conversaciones a una persona por reglas o cuando el cliente lo pide, con todo el historial adjunto.' },
    ],
    proof: [
      {
        title: 'Más de 1,000 conversaciones al día en producción',
        body: 'Una plataforma de WhatsApp para ventas y soporte donde los agentes resuelven cerca del 70% del trabajo. Más de 45 horas ahorradas cada semana.',
        href: '/blog/whatsapp-ai-agents-production-architecture',
        label: 'Lee la arquitectura',
      },
      {
        title: 'Facturas a QuickBooks, por WhatsApp',
        body: 'Un agente de finanzas que convierte fotos y PDF enviados por WhatsApp en registros limpios y responde preguntas con la contabilidad en vivo.',
        href: '/blog/whatsapp-to-quickbooks-ai-agent',
        label: 'Lee el caso',
      },
    ],
    worksWith: ['WhatsApp Business API', 'Google Calendar', 'HubSpot', 'Pipedrive', 'Google Sheets', 'Claude', 'OpenAI', 'Whisper'],
    faqs: [
      {
        q: '¿Usas la API oficial de WhatsApp Business?',
        a: 'Para marcas grandes, sí. Para negocios pequeños hay proveedores aprobados que conectan más rápido. En la llamada de descubrimiento te recomiendo uno según tu volumen y tu riesgo.',
      },
      {
        q: '¿Puede enviar mensajes masivos?',
        a: 'No. Los agentes que construyo responden a quienes te escriben y siguen las políticas de WhatsApp. Nada de envíos en frío ni mensajes no solicitados.',
      },
      {
        q: '¿Entiende notas de voz?',
        a: 'Sí. Las notas de voz se transcriben y se manejan como cualquier otro mensaje.',
      },
      {
        q: '¿El agente puede atender fuera de horario y agendar llamadas?',
        a: 'Sí. Responde a cualquier hora con tu propia información, califica al lead y agenda una llamada en el calendario de ventas para el siguiente horario hábil.',
      },
      {
        q: '¿Puede dar una cotización o un presupuesto?',
        a: 'Puede dar un rango inicial calculado con tus propias reglas de precios y luego agendar la consulta. Todo lo que requiere criterio pasa a una persona con la conversación completa.',
      },
      {
        q: 'Tengo un negocio pequeño en Colombia. ¿Hay una opción lista?',
        a: 'Sí. Bloomify, una de mis empresas, vende un agente de WhatsApp listo para negocios en Colombia, con paquetes de conversaciones prepagados y sin mensualidad.',
      },
    ],
    related: ['whatsapp-ai-agents-production-architecture', 'whatsapp-ai-agent-for-quotes-and-estimates', 'after-hours-whatsapp-ai-agent-lead-qualification'],
  },
  {
    slug: 'mcp-server-development',
    shortName: 'Desarrollo de servidores MCP',
    metaTitle: 'Desarrollo de servidores MCP para Claude | Miguel Muñoz',
    metaDescription:
      'Servidores MCP para que Claude, ChatGPT y otros asistentes de IA lean y actúen dentro de tu producto. Diseño de herramientas, autenticación y hosting.',
    h1: 'Servidores MCP para que Claude',
    highlight: 'trabaje dentro de tu producto.',
    lead: 'El Model Context Protocol permite que Claude, ChatGPT, Codex y otros asistentes usen tu software como lo haría una persona. Diseño y construyo servidores MCP con herramientas seguras, bien nombradas y rápidas, y los dejo funcionando en producción.',
    problemTitle: 'Por qué un servidor MCP, y por qué hecho con cuidado.',
    problem: [
      'Un servidor MCP convierte tu producto en algo que un asistente de IA puede operar. Tus usuarios piden en palabras normales y el asistente crea la tarea, encuentra el registro o actualiza el negocio. Es una nueva puerta de entrada a tu producto.',
      'También es una nueva superficie de ataque. La calidad de un servidor MCP está en sus herramientas: cuántas son, qué tan claros son sus nombres, qué puede cambiar cada una y cómo autentica a la persona detrás del asistente. Ahí es donde pongo el tiempo.',
    ],
    buildsTitle: 'Lo que construyo.',
    builds: [
      { name: 'Diseño de herramientas', body: 'Pocas herramientas que corresponden a intenciones reales del usuario, con nombres claros, entradas tipadas y salidas que el modelo puede leer.' },
      { name: 'Autenticación y permisos', body: 'OAuth o llaves de API ligadas al usuario real, con cada herramienta limitada a lo que ese usuario ya puede hacer en tu app.' },
      { name: 'Hosting', body: 'Servidores MCP remotos desplegados junto a tu API, con registro de cada llamada y límites de uso.' },
      { name: 'MCP interno para tu equipo', body: 'Tu CRM, tus documentos y tus tableros disponibles para Claude, para que tu equipo trabaje con datos en vivo en lugar de copiar y pegar.' },
    ],
    proof: [
      {
        title: 'Daylios, manejado por Claude',
        body: 'Mi propio sistema de negocio, donde Claude lee y actúa sobre proyectos, clientes, reuniones y pipeline a través de un servidor MCP todos los días.',
        href: '/blog/mcp-server-claude-runs-my-business',
        label: 'Lee cómo funciona',
      },
      {
        title: 'Sprintos, cada acción por MCP',
        body: 'Una app de código abierto de tareas y notas cuyo servidor MCP expone todo el producto, para que Claude, ChatGPT y Codex puedan ejecutar cualquier acción.',
        href: '/open-source/sprintos',
        label: 'Ver el proyecto',
      },
    ],
    worksWith: ['Claude', 'ChatGPT', 'Codex', 'Model Context Protocol', 'Node.js', 'TypeScript', 'OAuth', 'PostgreSQL', 'MongoDB'],
    faqs: [
      {
        q: '¿Qué asistentes pueden usar el servidor?',
        a: 'Cualquier cliente que hable MCP. Hoy eso incluye Claude, ChatGPT, Codex, Cursor y otros, a través de la URL de un servidor remoto o una instalación local.',
      },
      {
        q: '¿Tenemos que cambiar nuestra API?',
        a: 'Normalmente no. El servidor MCP va encima de tu API actual. A veces agrego uno o dos endpoints para que una herramienta haga en una llamada lo que una persona hace en cinco clics.',
      },
      {
        q: '¿Es seguro dejar que una IA cambie nuestros datos?',
        a: 'Solo a través de las herramientas que apruebes, con los mismos permisos del usuario y un registro de cada llamada. Las acciones destructivas pueden pedir confirmación.',
      },
    ],
    related: ['mcp-server-claude-runs-my-business', 'whatsapp-ai-agents-production-architecture'],
  },
];

const startingPointsEs = [
  {
    label: 'Dueño de negocio',
    problem: 'Tu equipo vuelve a digitar datos entre WhatsApp, hojas de cálculo, el CRM y la contabilidad.',
    service: 'ai-automation',
  },
  {
    label: 'Agencia o startup',
    problem: 'Necesitas IA dentro del producto, hecha para aguantar usuarios reales desde el primer día.',
    service: 'ai-agent-development',
  },
  {
    label: 'Equipo de ventas y soporte',
    problem: 'Los clientes escriben por WhatsApp más rápido de lo que tu equipo alcanza a responder.',
    service: 'whatsapp-ai-agents',
  },
  {
    label: 'Empresa de software',
    problem: 'Tus usuarios quieren manejar tu producto desde Claude o ChatGPT.',
    service: 'mcp-server-development',
  },
];

const services: Record<Locale, Service[]> = { en: servicesEn, es: servicesEs };
const startingPoints = { en: startingPointsEn, es: startingPointsEs };

export const servicesFor = (locale: Locale) => services[locale];

export const findService = (slug: string, locale: Locale = 'en') => services[locale].find((s) => s.slug === slug);

export const startingPointsFor = (locale: Locale) => startingPoints[locale];
