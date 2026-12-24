import { expect, it } from 'vitest';
import { DISHES } from '../src/data/dishes';

const urls = [
  ...new Set(
    DISHES.flatMap((d) => [d.recipe?.source?.url, ...(d.recipe?.alternatives ?? []).map((a) => a.url), d.image?.url, d.image?.pageUrl]).filter(
      (u): u is string => !!u,
    ),
  ),
];

// Các trang này từ chối yêu cầu tự động (403/406 hoặc robots.txt), nên không gọi; phải mở tay để kiểm tra.
const REFUSES_AUTOMATION = new Set([
  'www.loveandlemons.com',
  'feelgoodfoodie.net',
  'grandbaby-cakes.com',
  'leitesculinaria.com',
  'realgreekrecipes.com',
  'redhousespice.com',
  'sallysbakingaddiction.com',
  'www.chilipeppermadness.com',
  'www.daringgourmet.com',
  'www.deliciousmagazine.co.uk',
  'www.foodnetwork.com',
  'www.justonecookbook.com',
  'www.kawalingpinoy.com',
  'www.kitchensanctuary.com',
  'www.maangchi.com',
  'www.recipetineats.com',
  'www.saveur.com',
  'www.sbs.com.au',
  'www.skinnytaste.com',
  'www.texasmonthly.com',
  'www.themediterraneandish.com',
  'www.vegrecipesofindia.com',
  'www.whiskaffair.com',
  'www.williams-sonoma.com',
]);
const PER_HOST = 3;

const byHost = new Map<string, string[]>();
const skipped: string[] = [];
for (const url of urls) {
  const { host } = new URL(url);
  if (REFUSES_AUTOMATION.has(host)) skipped.push(url);
  else byHost.set(host, [...(byHost.get(host) ?? []), url]);
}

const THROTTLED = 'throttled';

async function check(url: string): Promise<string | null> {
  for (let attempt = 0; attempt < 2; attempt++) {
    try {
      const res = await fetch(url, { headers: { 'User-Agent': 'Mozilla/5.0' }, redirect: 'follow', signal: AbortSignal.timeout(20000) });
      await res.body?.cancel();
      if (res.status < 400) return null;
      if (res.status === 429) return THROTTLED;
      if (attempt === 1) return `${res.status} ${url}`;
    } catch (e) {
      if (attempt === 1) return `ERR ${url} (${(e as Error).message})`;
    }
  }
  return null;
}

it(`mọi link (${urls.length - skipped.length}, bỏ qua ${skipped.length}) đều mở được`, async () => {
  const failures: string[] = [];
  const unverified: string[] = [];
  const worker = async (queue: string[]) => {
    for (let url = queue.shift(); url; url = queue.shift()) {
      const failure = await check(url);
      if (failure === THROTTLED) {
        // Trang yêu cầu gọi chậm lại: dừng hẳn với trang đó, không gọi tiếp.
        unverified.push(url, ...queue.splice(0));
      } else if (failure) failures.push(failure);
    }
  };
  await Promise.all([...byHost.values()].flatMap((queue) => Array.from({ length: PER_HOST }, () => worker(queue))));
  if (unverified.length) console.warn(`Chưa kiểm được ${unverified.length} link vì trang giới hạn tốc độ:\n${unverified.join('\n')}`);
  expect(failures).toEqual([]);
}, 600000);
