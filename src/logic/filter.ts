import type { Dish, Ingredient } from '../data/types';

export type MaxMissing = 0 | 1 | 2;
export type MaxMinutes = 15 | 30 | 60 | null;
export type KindFilter = 'food' | 'drink' | 'all';

export interface Filters {
  fridge: string[];
  maxMissing: MaxMissing;
  maxMinutes: MaxMinutes;
  kind: KindFilter;
}

export const DEFAULT_FILTERS: Filters = { fridge: [], maxMissing: 2, maxMinutes: null, kind: 'all' };

export interface Match {
  dish: Dish;
  /** id nguyên liệu chính (không tính đồ có sẵn) đang có trong tủ lạnh */
  have: string[];
  /** id nguyên liệu chính (không tính đồ có sẵn) còn thiếu */
  missing: string[];
}

export function filterDishes(dishes: Dish[], byId: Map<string, Ingredient>, f: Filters): Match[] {
  const fridge = new Set(f.fridge.filter((id) => byId.has(id) && !byId.get(id)!.staple));
  const useFridge = fridge.size > 0;
  const out: Match[] = [];

  for (const dish of dishes) {
    if (f.kind === 'drink' && dish.kind !== 'do-uong') continue;
    if (f.kind === 'food' && dish.kind === 'do-uong') continue;
    if (f.maxMinutes !== null && dish.minutes > f.maxMinutes) continue;

    const main = dish.ingredients.filter((id) => !byId.get(id)?.staple);
    const have = main.filter((id) => fridge.has(id));
    const missing = main.filter((id) => !fridge.has(id));

    if (useFridge && (have.length === 0 || missing.length > f.maxMissing)) continue;
    out.push({ dish, have, missing });
  }
  return out;
}
