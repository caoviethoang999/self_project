import { describe, expect, it } from 'vitest';
import type { Dish, Ingredient } from '../data/types';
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
    expect(DEFAULT_FILTERS).toEqual({ fridge: [], maxMissing: 2, maxMinutes: null, kind: 'all' });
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
