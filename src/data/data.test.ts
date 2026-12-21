import { describe, expect, it } from 'vitest';
import { INGREDIENTS, INGREDIENT_BY_ID } from './ingredients';
import { DISHES } from './dishes';
import { DRINKS } from './dishes/do-uong';

const STAPLE_IDS = ['muoi', 'duong', 'tieu', 'nuoc-mam', 'nuoc-tuong', 'dau-an', 'toi', 'hanh-tim', 'nuoc'];
const MIN_DISHES = 30;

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
});
