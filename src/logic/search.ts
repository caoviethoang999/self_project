import type { Ingredient } from '../data/types';

/** Bỏ dấu tiếng Việt, đ→d, chữ thường, gộp khoảng trắng. */
export function normalizeVi(s: string): string {
  return s
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/đ/g, 'd')
    .replace(/Đ/g, 'D')
    .toLowerCase()
    .replace(/\s+/g, ' ')
    .trim();
}

export function searchIngredients(list: Ingredient[], query: string): Ingredient[] {
  const q = normalizeVi(query);
  if (!q) return list;
  return list.filter((x) => [x.name, ...(x.aliases ?? [])].some((n) => normalizeVi(n).includes(q)));
}
