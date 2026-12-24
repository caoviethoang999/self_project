import { describe, expect, it } from 'vitest';
import { INGREDIENTS, INGREDIENT_BY_ID } from './ingredients';
import { DISHES } from './dishes';
import { DRINKS } from './dishes/do-uong';
import { needsDonenessNote } from './safety';
import { COUNTRIES, COUNTRY_OF_DISH, countryOf } from './categories';
import { CUISINE_LABEL, type Cuisine, type Recipe } from './types';

const STAPLE_IDS = ['muoi', 'duong', 'tieu', 'nuoc-mam', 'nuoc-tuong', 'dau-an', 'toi', 'hanh-tim', 'nuoc'];
const MIN_DISHES = 100;
const MIN_RECIPES = 20;
const MIN_SOURCED = 1159;

describe('dữ liệu', () => {
  it('id món không trùng', () => {
    const ids = DISHES.map((d) => d.id);
    expect(ids.filter((id, i) => ids.indexOf(id) !== i)).toEqual([]);
  });

  it('id nguyên liệu không trùng', () => {
    const ids = INGREDIENTS.map((x) => x.id);
    expect(ids.filter((id, i) => ids.indexOf(id) !== i)).toEqual([]);
  });

  it('mọi id nguyên liệu được tham chiếu đều tồn tại', () => {
    const unknown: string[] = [];
    for (const d of DISHES) {
      for (const id of d.ingredients) if (!INGREDIENT_BY_ID.has(id)) unknown.push(`${d.id}:${id}`);
      for (const it of d.recipe?.items ?? [])
        if (it.ingredientId && !INGREDIENT_BY_ID.has(it.ingredientId)) unknown.push(`${d.id}:recipe:${it.ingredientId}`);
    }
    expect(unknown).toEqual([]);
  });

  it('thông tin cơ bản hợp lệ', () => {
    const bad = DISHES.filter(
      (d) => !(d.minutes > 0) || ![1, 2, 3].includes(d.difficulty) || !d.emoji.trim() || !d.description.trim() || !d.name.trim(),
    ).map((d) => d.id);
    expect(bad).toEqual([]);
  });

  it('món có recipe thì đủ khẩu phần, nguyên liệu và các bước', () => {
    const bad = DISHES.filter((d) => d.recipe && !(d.recipe.servings >= 1 && d.recipe.items.length >= 1 && d.recipe.steps.length >= 1)).map(
      (d) => d.id,
    );
    expect(bad).toEqual([]);
  });

  it("kind 'do-uong' khi và chỉ khi nằm trong do-uong.ts", () => {
    const drinkIds = new Set(DRINKS.map((d) => d.id));
    const bad = DISHES.filter((d) => (d.kind === 'do-uong') !== drinkIds.has(d.id)).map((d) => d.id);
    expect(bad).toEqual([]);
  });

  it('mỗi nguyên liệu trong tủ lạnh dùng được cho ít nhất một món', () => {
    const used = new Set(DISHES.flatMap((d) => d.ingredients));
    const parents = new Set(INGREDIENTS.flatMap((x) => x.parents ?? []));
    expect(INGREDIENTS.filter((x) => !x.staple && !used.has(x.id) && !parents.has(x.id)).map((x) => x.id)).toEqual([]);
  });

  it('nguyên liệu cha tồn tại, tên nguyên liệu không trùng', () => {
    expect(INGREDIENTS.flatMap((x) => x.parents ?? []).filter((id) => !INGREDIENT_BY_ID.has(id))).toEqual([]);
    const names = INGREDIENTS.map((x) => x.name.toLowerCase());
    expect(names.filter((n, i) => names.indexOf(n) !== i)).toEqual([]);
  });

  it('bảng quốc gia chỉ trỏ tới món có thật, mỗi quốc gia có từ 2 món', () => {
    const ids = new Set(DISHES.map((d) => d.id));
    expect(Object.keys(COUNTRY_OF_DISH).filter((id) => !ids.has(id))).toEqual([]);
    expect(COUNTRIES.filter((c) => DISHES.filter((d) => countryOf(d) === c.id).length < 2).map((c) => c.id)).toEqual([]);
    const known = new Set(COUNTRIES.map((c) => c.id));
    expect(DISHES.filter((d) => !known.has(countryOf(d))).map((d) => d.id)).toEqual([]);
  });

  it('nguyên liệu được chia nhỏ theo tên trong công thức', () => {
    const canh = DISHES.filter((d) => d.ingredients.includes('canh-ga'));
    expect(canh.length).toBeGreaterThan(3);
    for (const id of ['peach-cobbler', 'sinh-to-dao', 'tra-dao-cam-sa']) expect(DISHES.find((d) => d.id === id)!.ingredients, id).toContain('dao');
    expect(DISHES.find((d) => d.id === 'tiramisu')!.ingredients).toContain('mascarpone');
  });

  it('đủ 9 nguyên liệu luôn có sẵn', () => {
    for (const id of STAPLE_IDS) expect(INGREDIENT_BY_ID.get(id)?.staple, id).toBe(true);
  });

  it('mỗi món có ít nhất 1 nguyên liệu chính không phải đồ có sẵn', () => {
    const bad = DISHES.filter((d) => !d.ingredients.some((id) => !INGREDIENT_BY_ID.get(id)?.staple)).map((d) => d.id);
    expect(bad).toEqual([]);
  });

  it(`có ít nhất ${MIN_DISHES} món`, () => {
    expect(DISHES.length).toBeGreaterThanOrEqual(MIN_DISHES);
  });

  it(`có ít nhất ${MIN_RECIPES} món có công thức đầy đủ`, () => {
    expect(DISHES.filter((d) => d.recipe).length).toBeGreaterThanOrEqual(MIN_RECIPES);
  });

  it('công thức có thịt gia cầm, thịt heo, thịt xay hoặc hải sản phải hướng dẫn nấu chín', () => {
    const bad = DISHES.filter((d) => d.recipe && needsDonenessNote(d.recipe)).map((d) => d.id);
    expect(bad).toEqual([]);
  });

  it('kiểm tra an toàn bắt cả dòng nguyên liệu không gắn mã, theo tên', () => {
    const r: Recipe = { servings: 1, items: [{ name: 'Thịt gà', amount: '1' }], steps: ['Xào lên'] };
    expect(needsDonenessNote(r)).toBe(true);
    expect(needsDonenessNote({ ...r, steps: ['Xào đến khi chín'] })).toBe(false);
    expect(needsDonenessNote({ ...r, items: [{ name: 'Cà chua', amount: '1' }] })).toBe(false);
    expect(needsDonenessNote({ ...r, items: [{ name: 'Trứng gà', amount: '2 quả' }] })).toBe(false);
    expect(needsDonenessNote({ ...r, items: [{ name: 'Nước (hoặc nước dùng gà)', amount: '500 ml' }] })).toBe(false);
  });

  it('cua, ốc, sò, hến, huyết, bò xay cũng phải hướng dẫn nấu chín', () => {
    const r: Recipe = { servings: 1, items: [{ name: 'Riêu cua', amount: '300 g' }], steps: ['Nấu riêu'] };
    expect(needsDonenessNote(r)).toBe(true);
    expect(needsDonenessNote({ ...r, items: [{ ingredientId: 'cua', name: 'Cua đồng xay', amount: '1' }] })).toBe(true);
    for (const n of ['Ốc bươu', 'Sò huyết', 'Hến', 'Huyết heo luộc', 'Thịt bò xay'])
      expect(needsDonenessNote({ ...r, items: [{ name: n, amount: '1' }] }), n).toBe(true);
    expect(needsDonenessNote({ ...r, items: [{ name: 'Gốc ngò rí', amount: '1' }] })).toBe(false);
  });

  it('thịt cừu, thịt bê, tôm hùm, bạch tuộc, chả cá cũng phải hướng dẫn nấu chín', () => {
    const r: Recipe = { servings: 1, items: [], steps: ['Nấu lên'] };
    for (const n of ['Thịt cừu xay', 'Thịt bê', 'Đuôi tôm hùm', 'Bạch tuộc', 'Chả cá'])
      expect(needsDonenessNote({ ...r, items: [{ name: n, amount: '1' }] }), n).toBe(true);
    for (const id of ['thit-cuu', 'tom-hum', 'bach-tuoc', 'cha-ca', 'ca-ngu'])
      expect(needsDonenessNote({ ...r, items: [{ ingredientId: id, name: 'x', amount: '1' }] }), id).toBe(true);
    expect(needsDonenessNote({ ...r, items: [{ name: 'Bí đỏ', amount: '1' }] })).toBe(false);
    expect(needsDonenessNote({ ...r, items: [{ ingredientId: 'dau-ga', name: 'Đậu gà đã nấu', amount: '1' }] })).toBe(false);
  });

  it('mọi nền ẩm thực đều có món', () => {
    const used = new Set(DISHES.map((d) => d.cuisine));
    expect(Object.keys(CUISINE_LABEL).filter((c) => !used.has(c as Cuisine))).toEqual([]);
  });

  it('món có source: url https, có tên', () => {
    const bad = DISHES.filter((d) => d.recipe?.source && !(d.recipe.source.url.startsWith('https://') && d.recipe.source.name.trim())).map((d) => d.id);
    expect(bad).toEqual([]);
  });

  it('món có alternatives: 2–3 link https, mỗi link một trang khác nhau, khác cả nguồn chính', () => {
    const site = (u: string) => new URL(u).hostname.replace(/^www\./, '');
    const bad = DISHES.filter((d) => {
      const alts = d.recipe?.alternatives;
      if (!alts) return false;
      const urls = alts.map((a) => a.url);
      return (
        alts.length < 2 || alts.length > 3 ||
        !urls.every((u) => u.startsWith('https://')) ||
        !alts.every((a) => a.name.trim()) ||
        new Set([d.recipe!.source!.url, ...urls].map(site)).size !== urls.length + 1
      );
    }).map((d) => d.id);
    expect(bad).toEqual([]);
  });

  it('món có image: url https, có ghi nguồn ảnh và link bài gốc', () => {
    const bad = DISHES.filter((d) => d.image && !(d.image.url.startsWith('https://') && d.image.credit.trim() && d.image.pageUrl.startsWith('https://'))).map((d) => d.id);
    expect(bad).toEqual([]);
  });

  it('mọi món có recipe, recipe.source, 2–3 alternatives và image', () => {
    const bad = DISHES.filter((d) => {
      const n = d.recipe?.alternatives?.length ?? 0;
      return !d.recipe || !d.recipe.source || n < 2 || n > 3 || !d.image;
    }).map((d) => d.id);
    expect(bad).toEqual([]);
  });

  it('không có hai món trùng tên', () => {
    const names = DISHES.map((d) => d.name.toLowerCase());
    expect(names.filter((n, k) => names.indexOf(n) !== k)).toEqual([]);
  });

  it('không có hai món dùng chung một công thức nguồn', () => {
    const seen = new Map<string, string>();
    const clashes: string[] = [];
    for (const d of DISHES) {
      const url = d.recipe?.source?.url;
      if (!url) continue;
      if (seen.has(url)) clashes.push(`${seen.get(url)} = ${d.id}`);
      seen.set(url, d.id);
    }
    expect(clashes).toEqual([]);
  });

  it('không lấy công thức hay ảnh từ trang cửa hàng điện máy', () => {
    expect(JSON.stringify(DISHES).match(/https?:[^"]*(dienmay|tgdd|bachhoaxanh|fptshop|hoanghamobile)[^"]*/g)).toBeNull();
  });

  it(`có ít nhất ${MIN_SOURCED} món`, () => {
    expect(DISHES.length).toBeGreaterThanOrEqual(MIN_SOURCED);
  });
});
