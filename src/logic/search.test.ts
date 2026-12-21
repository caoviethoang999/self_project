import { describe, expect, it } from 'vitest';
import type { Ingredient } from '../data/types';
import { normalizeVi, searchIngredients } from './search';

const LIST: Ingredient[] = [
  { id: 'thit-ga', name: 'Thịt gà', group: 'thit', aliases: ['gà'] },
  { id: 'hanh-tay', name: 'Hành tây', group: 'rau-cu' },
  { id: 'thit-heo', name: 'Thịt heo', group: 'thit', aliases: ['thịt lợn'] },
  { id: 'dau-hu', name: 'Đậu hũ', group: 'dau-hat' },
];
const ids = (q: string) => searchIngredients(LIST, q).map((x) => x.id);

describe('normalizeVi', () => {
  it('bỏ dấu, đ→d, chữ thường, gộp khoảng trắng', () => {
    expect(normalizeVi('  Gà Đồi  Nướng ')).toBe('ga doi nuong');
  });
});

describe('searchIngredients', () => {
  it('gõ không dấu vẫn tìm được', () => {
    expect(ids('ga')).toContain('thit-ga');
    expect(ids('hanh tay')).toEqual(['hanh-tay']);
    expect(ids('dau hu')).toEqual(['dau-hu']);
  });
  it('khớp tên gọi khác', () => {
    expect(ids('lon')).toEqual(['thit-heo']);
  });
  it('chuỗi rỗng trả về cả danh sách', () => {
    expect(ids('  ')).toHaveLength(4);
  });
});
