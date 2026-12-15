export const serviceSlugsEs: Record<string, string> = {
  'ai-automation': 'automatizacion-con-ia',
  'ai-agent-development': 'desarrollo-de-agentes-de-ia',
  'whatsapp-ai-agents': 'agentes-de-ia-para-whatsapp',
  'mcp-server-development': 'desarrollo-de-servidores-mcp',
};

export const blogSlugsEs: Record<string, string> = {
  '111023-advanced-array-manipulation-in-javascript': 'manipulacion-avanzada-de-arrays-en-javascript',
  '111023-exploring-prisma': 'prisma-orm-para-backend',
  '111023-exploring-react-a-journey-through-hooks': 'react-hooks-rendimiento-y-ventajas',
  '111023-the-power-of-node-js': 'nodejs-para-desarrollo-backend',
  '111023-the-power-of-react-native': 'react-native-caracteristicas-clave',
  '111023-unveiling-core-features-next-js': 'caracteristicas-de-nextjs',
  'ai-lead-sourcing-zoominfo-claude-pipedrive': 'prospeccion-de-leads-con-ia-zoominfo-claude-pipedrive',
  'go-backend-why-i-switched-from-nodejs': 'por-que-cambie-nodejs-por-go',
  'mcp-server-claude-runs-my-business': 'servidor-mcp-para-que-claude-maneje-mi-negocio',
  'rag-over-company-data-production': 'rag-sobre-datos-de-empresa-en-produccion',
  'rust-for-backend-engineers-honest-review': 'rust-para-ingenieros-backend-opinion-honesta',
  'whatsapp-ai-agents-production-architecture': 'agentes-de-ia-en-whatsapp-en-produccion',
  'whatsapp-to-quickbooks-ai-agent': 'de-whatsapp-a-quickbooks-con-un-agente-de-ia',
  'whatsapp-ai-agent-for-quotes-and-estimates': 'agente-de-ia-en-whatsapp-para-cotizaciones-y-presupuestos',
  'after-hours-whatsapp-ai-agent-lead-qualification': 'agente-de-ia-en-whatsapp-fuera-de-horario',
};

const fixedPairs: Record<string, string> = {
  '/': '/es',
  '/companies': '/es/empresas',
  '/services': '/es/servicios',
  '/open-source': '/es/codigo-abierto',
  '/open-source/hagalecrm': '/es/codigo-abierto/hagalecrm',
  '/open-source/sprintos': '/es/codigo-abierto/sprintos',
  '/projects': '/es/proyectos',
  '/about': '/es/sobre-mi',
  '/blog': '/es/blog',
  '/privacy-policy': '/es/privacidad',
  '/terms-and-conditions': '/es/terminos',
};

const prefixed = (map: Record<string, string>, enBase: string, esBase: string) =>
  Object.fromEntries(Object.entries(map).map(([en, es]) => [`${enBase}/${en}`, `${esBase}/${es}`]));

export const routePairs: Record<string, string> = {
  ...fixedPairs,
  ...prefixed(serviceSlugsEs, '/services', '/es/servicios'),
  ...prefixed(blogSlugsEs, '/blog', '/es/blog'),
};
