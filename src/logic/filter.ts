import { countryOf, isSweet, mainsOf, type MainId } from '../data/categories';
import type { Dish, Ingredient } from '../data/types';

export type MaxMissing = 0 | 1 | 2;
export type MaxMinutes = 15 | 30 | 60 | null;
export type DifficultyFilter = Dish['difficulty'] | null;
export type KindFilter = 'food' | 'savory' | 'sweet' | 'drink' | 'all';

export interface Filters {
  fridge: string[];
  maxMissing: MaxMissing;
  maxMinutes: MaxMinutes;
  kind: KindFilter;
  difficulty: DifficultyFilter;
  /** chọn nhiều thì lấy món có ít nhất một thứ */
  mains: MainId[];
  countries: string[];
}

export const DEFAULT_FILTERS: Filters = { fridge: [], maxMissing: 2, maxMinutes: null, kind: 'all', difficulty: null, mains: [], countries: [] };

export interface Match {
  dish: Dish;
  /** id nguyên liệu chính (không tính đồ có sẵn) đang có trong tủ lạnh */
  have: string[];
  /** id nguyên liệu chính (không tính đồ có sẵn) còn thiếu */
  missing: string[];
}

function matchesKind(dish: Dish, kind: KindFilter): boolean {
  if (kind === 'all') return true;
  const drink = dish.kind === 'do-uong';
  if (kind === 'drink') return drink;
  if (drink) return false;
  return kind === 'food' || isSweet(dish) === (kind === 'sweet');
}

/** Mọi nguyên liệu coi như đang có: đồ đã chọn, các loại nhỏ hơn, và loại chung của nó. */
function expandFridge(picked: Set<string>, byId: Map<string, Ingredient>): Set<string> {
  const out = new Set(picked);
  for (const x of byId.values()) {
    if (x.parents?.some((p) => picked.has(p))) out.add(x.id);
    if (x.parents && picked.has(x.id)) out.add(x.parents[0]);
  }
  return out;
}

/** So một món với đồ đã chọn trong tủ lạnh, không lọc gì. */
export function matchDish(dish: Dish, byId: Map<string, Ingredient>, fridge: string[]): Match {
  const picked = new Set(fridge.filter((id) => byId.has(id) && !byId.get(id)!.staple));
  return compare(dish, byId, expandFridge(picked, byId));
}

function compare(dish: Dish, byId: Map<string, Ingredient>, fridge: Set<string>): Match {
  const main = dish.ingredients.filter((id) => !byId.get(id)?.staple);
  return { dish, have: main.filter((id) => fridge.has(id)), missing: main.filter((id) => !fridge.has(id)) };
}

export function filterDishes(dishes: Dish[], byId: Map<string, Ingredient>, f: Filters): Match[] {
  const picked = new Set(f.fridge.filter((id) => byId.has(id) && !byId.get(id)!.staple));
  const useFridge = picked.size > 0;
  const fridge = expandFridge(picked, byId);
  const out: Match[] = [];

  for (const dish of dishes) {
    if (!matchesKind(dish, f.kind)) continue;
    if (f.countries.length > 0 && !f.countries.includes(countryOf(dish))) continue;
    if (f.difficulty !== null && dish.difficulty !== f.difficulty) continue;
    if (f.maxMinutes !== null && dish.minutes > f.maxMinutes) continue;

    if (f.mains.length > 0) {
      const has = mainsOf(dish);
      if (!f.mains.some((m) => has.has(m))) continue;
    }

    const m = compare(dish, byId, fridge);
    if (useFridge && (m.have.length === 0 || m.missing.length > f.maxMissing)) continue;
    out.push(m);
  }
  return out;
}
