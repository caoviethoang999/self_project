import { beforeEach, describe, expect, it } from 'vitest';
import { DEFAULT_FILTERS } from './filter';
import { addHistory, HISTORY_LIMIT, loadState, saveState, STORAGE_KEY, type SavedState } from './storage';

const ING = new Set(['ga', 'trung']);
const DISH = new Set(['pho', 'com']);

class MemStorage implements Storage {
  data = new Map<string, string>();
  get length() { return this.data.size; }
  clear() { this.data.clear(); }
  getItem(k: string) { return this.data.get(k) ?? null; }
  key(i: number) { return [...this.data.keys()][i] ?? null; }
  removeItem(k: string) { this.data.delete(k); }
  setItem(k: string, v: string) { this.data.set(k, v); }
}

let s: MemStorage;
beforeEach(() => { s = new MemStorage(); });

describe('loadState', () => {
  it('không có dữ liệu → mặc định', () => {
    expect(loadState(s, ING, DISH)).toEqual({ filters: DEFAULT_FILTERS, history: [] });
  });

  it.each(['{hỏng', '42', 'null', '[]'])('dữ liệu hỏng %s → mặc định, không ném lỗi', (raw) => {
    s.setItem(STORAGE_KEY, raw);
    expect(loadState(s, ING, DISH)).toEqual({ filters: DEFAULT_FILTERS, history: [] });
  });

  it('trường sai kiểu → lấy mặc định cho trường đó, giữ trường đúng', () => {
    s.setItem(STORAGE_KEY, JSON.stringify({ filters: { fridge: ['ga'], maxMissing: 5, maxMinutes: 30, kind: 'x', difficulty: 9 }, history: 'x' }));
    expect(loadState(s, ING, DISH)).toEqual({
      filters: { fridge: ['ga'], maxMissing: 2, maxMinutes: 30, kind: 'all', difficulty: null, mains: [], countries: [] },
      history: [],
    });
  });

  it('bỏ id nguyên liệu và id món không còn tồn tại', () => {
    s.setItem(STORAGE_KEY, JSON.stringify({
      filters: { ...DEFAULT_FILTERS, fridge: ['ga', 'da-xoa', 3] },
      history: [{ dishId: 'pho', at: 1 }, { dishId: 'da-xoa', at: 2 }, { at: 3 }],
    }));
    expect(loadState(s, ING, DISH)).toEqual({ filters: { ...DEFAULT_FILTERS, fridge: ['ga'] }, history: [{ dishId: 'pho', at: 1 }] });
  });
});

describe('loại món đã lưu', () => {
  it('giá trị lạ trong loại món và quốc gia bị bỏ qua', () => {
    s.setItem(STORAGE_KEY, JSON.stringify({ filters: { ...DEFAULT_FILTERS, mains: ['ga', 'x', 1], countries: ['viet', 'x', 'viet'] } }));
    expect(loadState(s, ING, DISH).filters).toEqual({ ...DEFAULT_FILTERS, mains: ['ga'], countries: ['viet'] });
  });
});

describe('món bị xoá khỏi dữ liệu', () => {
  it('lịch sử chứa id món đã bị xoá bị bỏ qua', () => {
    s.setItem(STORAGE_KEY, JSON.stringify({ filters: DEFAULT_FILTERS, history: [{ dishId: 'goulash', at: 1 }, { dishId: 'com', at: 2 }] }));
    expect(loadState(s, ING, DISH).history).toEqual([{ dishId: 'com', at: 2 }]);
  });
});

describe('saveState', () => {
  it('lưu rồi đọc lại đúng', () => {
    const st: SavedState = { filters: { fridge: ['trung'], maxMissing: 1, maxMinutes: 15, kind: 'sweet', difficulty: 3, mains: ['ga'], countries: ['viet', 'mexico'] }, history: [{ dishId: 'com', at: 5 }] };
    saveState(s, st);
    expect(loadState(s, ING, DISH)).toEqual(st);
  });

  it('setItem ném lỗi (hết dung lượng, chế độ riêng tư) → không ném', () => {
    s.setItem = () => { throw new Error('QuotaExceeded'); };
    expect(() => saveState(s, { filters: DEFAULT_FILTERS, history: [] })).not.toThrow();
  });
});

describe('addHistory', () => {
  it('mới nhất ở đầu, giữ tối đa 20', () => {
    let h: ReturnType<typeof addHistory> = [];
    for (let i = 0; i < 25; i++) h = addHistory(h, `m${i}`, i);
    expect(HISTORY_LIMIT).toBe(20);
    expect(h).toHaveLength(20);
    expect(h[0]).toEqual({ dishId: 'm24', at: 24 });
    expect(h[19].dishId).toBe('m5');
  });
});
