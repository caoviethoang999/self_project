import { describe, expect, it } from 'vitest';
import type { Dish, Ingredient } from '../data/types';
import { MAINS } from '../data/categories';
import { DISHES } from '../data/dishes';
import { INGREDIENT_BY_ID } from '../data/ingredients';
import { DEFAULT_FILTERS, filterDishes, type Filters } from './filter';

const ING: Ingredient[] = [
  { id: 'toi', name: 'Tỏi', group: 'gia-vi', staple: true },
  { id: 'nuoc-mam', name: 'Nước mắm', group: 'gia-vi', staple: true },
  { id: 'ga', name: 'Gà', group: 'thit' },
  { id: 'hanh-tay', name: 'Hành tây', group: 'rau-cu' },
  { id: 'ot', name: 'Ớt', group: 'rau-cu' },
  { id: 'trung', name: 'Trứng', group: 'trung-sua' },
  { id: 'cam', name: 'Cam', group: 'trai-cay' },
];
const BY_ID = new Map(ING.map((i) => [i.id, i]));

const dish = (id: string, ingredients: string[], minutes = 20, kind: Dish['kind'] = 'mon-chinh'): Dish => ({
  id, name: id, cuisine: 'viet', kind, emoji: '🍽️', description: 'x', ingredients, minutes, difficulty: 1,
});

const GA_XAO = dish('ga-xao', ['ga', 'hanh-tay', 'ot', 'toi']);
const TRUNG = dish('trung-chien', ['trung', 'nuoc-mam'], 10);
const CAM = dish('nuoc-cam', ['cam'], 5, 'do-uong');
const LAU = dish('lau', ['ga', 'trung'], 31);
const ALL = [GA_XAO, TRUNG, CAM, LAU];

const f = (over: Partial<Filters>): Filters => ({ ...DEFAULT_FILTERS, ...over });

describe('filterDishes', () => {
  it('mặc định: tủ lạnh trống, thiếu 2, mọi thời gian, mọi loại', () => {
    expect(DEFAULT_FILTERS).toEqual({ fridge: [], maxMissing: 2, maxMinutes: null, kind: 'all', difficulty: null, mains: [], countries: [] });
  });

  it('tủ lạnh trống → giữ mọi món, missing là các nguyên liệu không-staple', () => {
    const r = filterDishes(ALL, BY_ID, f({}));
    expect(r.map((m) => m.dish.id)).toEqual(['ga-xao', 'trung-chien', 'nuoc-cam', 'lau']);
    expect(r[0]).toMatchObject({ have: [], missing: ['ga', 'hanh-tay', 'ot'] });
  });

  it('fridge=[ga], maxMissing=2 → có gà xào, thiếu hành tây và ớt', () => {
    const r = filterDishes([GA_XAO], BY_ID, f({ fridge: ['ga'] }));
    expect(r).toEqual([{ dish: GA_XAO, have: ['ga'], missing: ['hanh-tay', 'ot'] }]);
  });

  it('cùng món nhưng maxMissing=1 → bị loại', () => {
    expect(filterDishes([GA_XAO], BY_ID, f({ fridge: ['ga'], maxMissing: 1 }))).toEqual([]);
  });

  it('món không dùng nguyên liệu nào trong tủ lạnh bị loại khi tủ lạnh có đồ', () => {
    expect(filterDishes([CAM], BY_ID, f({ fridge: ['trung'] }))).toEqual([]);
  });

  it('staple không bao giờ là thiếu hay có; tủ lạnh chỉ có staple coi như trống', () => {
    const r = filterDishes([TRUNG, GA_XAO], BY_ID, f({ fridge: ['toi', 'nuoc-mam'] }));
    expect(r.map((m) => m.dish.id)).toEqual(['trung-chien', 'ga-xao']);
    expect(r[0]).toMatchObject({ have: [], missing: ['trung'] });
    expect(r[1].missing).not.toContain('toi');
  });

  it('maxMinutes=30 loại món 31 phút, giữ món 30 phút', () => {
    const d30 = dish('d30', ['trung'], 30);
    const r = filterDishes([d30, LAU], BY_ID, f({ maxMinutes: 30 }));
    expect(r.map((m) => m.dish.id)).toEqual(['d30']);
  });

  it("kind 'drink' chỉ giữ đồ uống, 'food' loại đồ uống", () => {
    expect(filterDishes(ALL, BY_ID, f({ kind: 'drink' })).map((m) => m.dish.id)).toEqual(['nuoc-cam']);
    expect(filterDishes(ALL, BY_ID, f({ kind: 'food' })).map((m) => m.dish.id)).not.toContain('nuoc-cam');
  });

  it('id lạ trong tủ lạnh bị bỏ qua, không ném lỗi', () => {
    const r = filterDishes([TRUNG], BY_ID, f({ fridge: ['khong-ton-tai', 'trung'] }));
    expect(r).toEqual([{ dish: TRUNG, have: ['trung'], missing: [] }]);
  });
});

describe('lọc theo loại món', () => {
  const real = (over: Partial<Filters>) => filterDishes(DISHES, INGREDIENT_BY_ID, f(over)).map((m) => m.dish);
  const ids = (over: Partial<Filters>) => new Set(real(over).map((d) => d.id));

  it('món mặn và món ngọt không trùng nhau, cộng lại đúng bằng món ăn, không có đồ uống', () => {
    const savory = ids({ kind: 'savory' });
    const sweet = ids({ kind: 'sweet' });
    expect([...savory].filter((id) => sweet.has(id))).toEqual([]);
    expect(savory.size + sweet.size).toBe(ids({ kind: 'food' }).size);
    expect(sweet.has('tiramisu')).toBe(true);
    expect(sweet.has('granola')).toBe(true);
    expect(savory.has('canh-ca-chua-trung')).toBe(true);
  });

  it('chọn thịt gà → mọi món đều có gà; chọn thêm thịt heo → lấy món có gà HOẶC heo', () => {
    const ga = real({ mains: ['ga'] });
    expect(ga.length).toBeGreaterThan(50);
    for (const d of ga) expect(d.recipe!.items.some((i) => /gà/i.test(i.name) || i.ingredientId === 'dui-ga'), d.id).toBe(true);
    const heo = ids({ mains: ['heo'] });
    const both = ids({ mains: ['ga', 'heo'] });
    expect(both).toEqual(new Set([...ga.map((d) => d.id), ...heo]));
  });

  it('độ khó: chọn mức nào chỉ ra món mức đó; ba mức cộng lại đủ mọi món', () => {
    const sizes = ([1, 2, 3] as const).map((difficulty) => {
      const got = real({ difficulty });
      expect(got.every((d) => d.difficulty === difficulty)).toBe(true);
      return got.length;
    });
    expect(sizes.every((n) => n >= 12)).toBe(true);
    expect(sizes[0] + sizes[1] + sizes[2]).toBe(DISHES.length);
  });

  it('thịt xay được xếp theo đúng loại thịt', () => {
    expect(ids({ mains: ['heo'] }).has('bun-cha')).toBe(true);
    expect(ids({ mains: ['bo'] }).has('taco-salad')).toBe(true);
    expect(ids({ mains: ['heo'] }).has('taco-salad')).toBe(false);
    const mixed = 'hambagu';
    expect(ids({ mains: ['bo'] }).has(mixed) && ids({ mains: ['heo'] }).has(mixed)).toBe(true);
  });

  it('mỗi nhóm nguyên liệu chính có ít nhất 5 món', () => {
    expect(MAINS.filter((m) => real({ mains: [m.id] }).length < 5).map((m) => m.id)).toEqual([]);
  });

  it('nhóm trứng không lẫn bánh ngọt', () => {
    expect(real({ mains: ['trung'] }).filter((d) => d.kind === 'trang-mieng').map((d) => d.id)).toEqual([]);
  });

  it('quốc gia: chọn nhiều nước thì gộp lại, kết hợp với thịt gà và thời gian', () => {
    const mx = ids({ countries: ['mexico'] });
    const vn = ids({ countries: ['viet'] });
    expect(mx.has('guacamole')).toBe(true);
    expect(mx.has('ceviche')).toBe(false);
    expect(ids({ countries: ['mexico', 'viet'] }).size).toBe(mx.size + vn.size);
    for (const d of real({ countries: ['viet'], mains: ['ga'], maxMinutes: 60 })) {
      expect(d.cuisine).toBe('viet');
      expect(d.minutes).toBeLessThanOrEqual(60);
    }
  });
});

describe('nguyên liệu chi tiết', () => {
  const FAMILY: Ingredient[] = [
    { id: 'ga', name: 'Gà', group: 'thit' },
    { id: 'uc-ga', name: 'Ức gà', group: 'thit', parents: ['ga'] },
    { id: 'dui-ga', name: 'Đùi gà', group: 'thit', parents: ['ga'] },
    { id: 'xay', name: 'Thịt xay', group: 'thit' },
    { id: 'ga-xay', name: 'Gà xay', group: 'thit', parents: ['xay', 'ga'] },
  ];
  const by = new Map(FAMILY.map((i) => [i.id, i]));
  const match = (need: string, fridge: string) => filterDishes([dish('d', [need])], by, f({ fridge: [fridge], maxMissing: 0 })).length === 1;

  it('có "Gà" thì làm được món cần ức gà hoặc gà xay', () => {
    expect(match('uc-ga', 'ga')).toBe(true);
    expect(match('ga-xay', 'ga')).toBe(true);
  });
  it('có "Ức gà" thì làm được món chỉ ghi chung là gà, nhưng không thay cho đùi gà', () => {
    expect(match('ga', 'uc-ga')).toBe(true);
    expect(match('dui-ga', 'uc-ga')).toBe(false);
  });
  it('gà xay dùng được cho món cần thịt xay, không dùng cho món cần gà miếng', () => {
    expect(match('xay', 'ga-xay')).toBe(true);
    expect(match('ga', 'ga-xay')).toBe(false);
  });
});
