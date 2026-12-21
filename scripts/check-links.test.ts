import { expect, it } from 'vitest';
import { DISHES } from '../src/data/dishes';

const urls = [
  ...new Set(
    DISHES.flatMap((d) => [d.recipe?.source?.url, ...(d.recipe?.alternatives ?? []).map((a) => a.url), d.image?.url, d.image?.pageUrl]).filter(
      (u): u is string => !!u,
    ),
  ),
];

async function check(url: string): Promise<string | null> {
  for (let attempt = 0; attempt < 2; attempt++) {
    try {
      const res = await fetch(url, { headers: { 'User-Agent': 'Mozilla/5.0' }, redirect: 'follow', signal: AbortSignal.timeout(20000) });
      if (res.status < 400) return null;
      if (attempt === 1) return `${res.status} ${url}`;
    } catch (e) {
      if (attempt === 1) return `ERR ${url} (${(e as Error).message})`;
    }
  }
  return null;
}

it(`mọi link (${urls.length}) đều mở được`, async () => {
  const failures: string[] = [];
  for (let i = 0; i < urls.length; i += 8) {
    const batch = await Promise.all(urls.slice(i, i + 8).map(check));
    failures.push(...batch.filter((x): x is string => !!x));
  }
  expect(failures).toEqual([]);
}, 600000);
