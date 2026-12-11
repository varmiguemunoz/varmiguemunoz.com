import { routePairs } from '@/data/routes';
import { absoluteUrl } from '@/data/site';

export type Locale = 'en' | 'es';

export type Alternate = { lang: string; url: string };

const englishByEs = Object.fromEntries(Object.entries(routePairs).map(([en, es]) => [es, en]));

const splitHash = (path: string) => {
  const index = path.indexOf('#');
  return index === -1 ? { base: path, hash: '' } : { base: path.slice(0, index), hash: path.slice(index) };
};

const findPair = (path: string) => {
  if (routePairs[path]) return { en: path, es: routePairs[path] };
  if (englishByEs[path]) return { en: englishByEs[path], es: path };
  return null;
};

export const localeFromPath = (path: string): Locale => (path === '/es' || path.startsWith('/es/') ? 'es' : 'en');

export const pathFor = (locale: Locale, englishPath: string) => {
  if (locale === 'en') return englishPath;
  const { base, hash } = splitHash(englishPath);
  const esBase = routePairs[base || '/'];
  return esBase ? `${esBase}${hash}` : englishPath;
};

export const alternatesFor = (path: string): Alternate[] => {
  const pair = findPair(path);
  if (!pair) return [];
  return [
    { lang: 'en', url: absoluteUrl(pair.en) },
    { lang: 'es', url: absoluteUrl(pair.es) },
    { lang: 'x-default', url: absoluteUrl(pair.en) },
  ];
};

export const counterpartPath = (path: string, locale: Locale) => {
  const pair = findPair(path);
  if (!pair) return null;
  return locale === 'en' ? pair.es : pair.en;
};

export const homePath = (locale: Locale) => (locale === 'en' ? '/' : '/es');
