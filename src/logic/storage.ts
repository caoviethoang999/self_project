import { COUNTRIES, MAINS } from '../data/categories';
import { DEFAULT_FILTERS, type Filters } from './filter';

export const STORAGE_KEY = 'food-roulette:v1';
export const HISTORY_LIMIT = 20;

export interface HistoryEntry {
  dishId: string;
  at: number;
}

export interface SavedState {
  filters: Filters;
  history: HistoryEntry[];
}

const isObj = (v: unknown): v is Record<string, unknown> => typeof v === 'object' && v !== null && !Array.isArray(v);
const oneOf = <T>(v: unknown, allowed: readonly T[], fallback: T): T => (allowed.includes(v as T) ? (v as T) : fallback);

const knownIds = <T extends string>(v: unknown, allowed: readonly { id: T }[]): T[] =>
  Array.isArray(v) ? allowed.map((x) => x.id).filter((id) => v.includes(id)) : [];

export function loadState(storage: Storage, validIngredientIds: Set<string>, validDishIds: Set<string>): SavedState {
  let raw: unknown;
  try {
    raw = JSON.parse(storage.getItem(STORAGE_KEY) ?? 'null');
  } catch {
    raw = null;
  }
  const root = isObj(raw) ? raw : {};
  const f = isObj(root.filters) ? root.filters : {};

  const filters: Filters = {
    fridge: Array.isArray(f.fridge)
      ? [...new Set(f.fridge.filter((id): id is string => typeof id === 'string' && validIngredientIds.has(id)))]
      : DEFAULT_FILTERS.fridge,
    maxMissing: oneOf(f.maxMissing, [0, 1, 2] as const, DEFAULT_FILTERS.maxMissing),
    maxMinutes: oneOf(f.maxMinutes, [15, 30, 60, null] as const, DEFAULT_FILTERS.maxMinutes),
    kind: oneOf(f.kind, ['food', 'savory', 'sweet', 'drink', 'all'] as const, DEFAULT_FILTERS.kind),
    difficulty: oneOf(f.difficulty, [1, 2, 3, null] as const, DEFAULT_FILTERS.difficulty),
    mains: knownIds(f.mains, MAINS),
    countries: knownIds(f.countries, COUNTRIES),
  };

  const history = Array.isArray(root.history)
    ? root.history
        .filter((h): h is HistoryEntry => isObj(h) && typeof h.dishId === 'string' && validDishIds.has(h.dishId) && typeof h.at === 'number')
        .map(({ dishId, at }) => ({ dishId, at }))
        .slice(0, HISTORY_LIMIT)
    : [];

  return { filters, history };
}

export function saveState(storage: Storage, s: SavedState): void {
  try {
    storage.setItem(STORAGE_KEY, JSON.stringify(s));
  } catch {
    // Hết dung lượng hoặc trình duyệt chặn lưu trữ: bỏ qua, app vẫn chạy.
  }
}

export function addHistory(history: HistoryEntry[], dishId: string, at: number): HistoryEntry[] {
  return [{ dishId, at }, ...history].slice(0, HISTORY_LIMIT);
}

class MemoryStorage implements Storage {
  private data = new Map<string, string>();
  get length() {
    return this.data.size;
  }
  clear() {
    this.data.clear();
  }
  getItem(k: string) {
    return this.data.get(k) ?? null;
  }
  key(i: number) {
    return [...this.data.keys()][i] ?? null;
  }
  removeItem(k: string) {
    this.data.delete(k);
  }
  setItem(k: string, v: string) {
    this.data.set(k, v);
  }
}

/** localStorage, hoặc bộ nhớ tạm nếu trình duyệt chặn truy cập (chế độ riêng tư, iframe sandbox). */
export function safeStorage(): Storage {
  try {
    const s = window.localStorage;
    s.getItem(STORAGE_KEY);
    return s;
  } catch {
    return new MemoryStorage();
  }
}
