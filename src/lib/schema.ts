import { PERSON, SITE_URL, SOCIAL, absoluteUrl } from '@/data/site';

export const PERSON_ID = `${SITE_URL}/#person`;
export const WEBSITE_ID = `${SITE_URL}/#website`;

const companySameAs = [
  { name: 'AliMunozAdvisory', url: 'https://www.alimunozadvisory.com' },
  { name: 'Pintoso', url: 'https://www.pintosostudio.com' },
  { name: 'Bloomify', url: 'https://www.bloomify.tech' },
];

export const siteGraph = () => ({
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'WebSite',
      '@id': WEBSITE_ID,
      url: SITE_URL,
      name: 'Miguel Muñoz',
      inLanguage: ['en', 'es'],
      publisher: { '@id': PERSON_ID },
    },
    {
      '@type': 'Person',
      '@id': PERSON_ID,
      name: PERSON.name,
      alternateName: PERSON.handle,
      jobTitle: PERSON.jobTitle,
      url: SITE_URL,
      image: absoluteUrl(PERSON.avatar),
      knowsAbout: ['LLM agents', 'RAG', 'AI automation', 'MCP servers', 'WhatsApp Business API', 'CRM integrations', 'Node.js', 'Go', 'Python'],
      knowsLanguage: ['en', 'es'],
      sameAs: [...SOCIAL.map((s) => s.url), 'https://github.com/varmiguemunoz/hagalecrm', 'https://github.com/varmiguemunoz/sprintos'],
      worksFor: companySameAs.map((c) => ({ '@type': 'Organization', name: c.name, url: c.url })),
    },
  ],
});

export const breadcrumbs = (items: { name: string; path: string }[]) => ({
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: items.map((item, index) => ({
    '@type': 'ListItem',
    position: index + 1,
    name: item.name,
    item: absoluteUrl(item.path),
  })),
});

export const faqPage = (items: { q: string; a: string }[]) => ({
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: items.map((item) => ({
    '@type': 'Question',
    name: item.q,
    acceptedAnswer: { '@type': 'Answer', text: item.a },
  })),
});
