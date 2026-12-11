export const MIN_STARS_TO_SHOW = 10;

const cache = new Map<string, Promise<number | null>>();

const requestStars = async (repo: string): Promise<number | null> => {
  try {
    const response = await fetch(`https://api.github.com/repos/${repo}`, {
      headers: { Accept: 'application/vnd.github+json', 'User-Agent': 'varmiguemunoz.com' },
    });
    if (!response.ok) return null;
    const data = (await response.json()) as { stargazers_count?: number };
    return data.stargazers_count ?? null;
  } catch {
    return null;
  }
};

export const githubStars = (repo: string) => {
  if (!cache.has(repo)) cache.set(repo, requestStars(repo));
  return cache.get(repo) as Promise<number | null>;
};

export const githubUrl = (repo: string) => `https://github.com/${repo}`;
