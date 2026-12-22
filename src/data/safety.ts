import type { Recipe } from './types';

/** Nguyên liệu phải nấu chín kỹ. */
export const MUST_COOK_IDS = ['thit-ga', 'thit-heo', 'suon-heo', 'thit-xay', 'thit-vit', 'thit-xong-khoi', 'tom', 'muc', 'ngheu', 'ca-hoi', 'ca-phi-le', 'cua', 'thit-cuu', 'tom-hum', 'bach-tuoc', 'cha-ca', 'ca-ngu', 'so-diep'];
/** Dòng chứa các cụm này không tính là thịt/hải sản sống (trứng gà, nước dùng gà, hạt nêm gà…). */
export const NOT_RAW_MEAT = ['trứng', 'đậu gà', 'nước dùng', 'nước luộc', 'hạt nêm', 'bột', 'nước mắm', 'dầu hào'];
export const MUST_COOK_WORDS = ['gà', 'heo', 'lợn', 'ba chỉ', 'sườn', 'thịt xay', 'thịt băm', 'tôm', 'mực', 'nghêu', 'cá ', 'vịt', 'bacon', 'xông khói', 'cua', 'ghẹ', ' ốc', ' sò', ' hến', 'huyết', 'bò xay', 'bò băm', 'cừu', ' bê ', 'bạch tuộc', 'chả cá'];

/** Công thức có nguyên liệu phải nấu chín kỹ nhưng chưa có lưu ý an toàn và không bước nào nhắc đến độ chín. */
export function needsDonenessNote(recipe: Recipe): boolean {
  const risky = recipe.items.some((it) => {
    if (it.ingredientId && MUST_COOK_IDS.includes(it.ingredientId)) return true;
    const name = ` ${it.name.toLowerCase()} `;
    if (NOT_RAW_MEAT.some((w) => name.includes(w))) return false;
    return MUST_COOK_WORDS.some((w) => name.includes(w));
  });
  if (!risky) return false;
  return !recipe.safetyNote && !recipe.steps.some((s) => s.includes('chín'));
}
