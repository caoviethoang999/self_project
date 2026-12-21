export type IngredientGroup =
  | 'thit'
  | 'hai-san'
  | 'rau-cu'
  | 'trung-sua'
  | 'tinh-bot'
  | 'dau-hat'
  | 'trai-cay'
  | 'gia-vi'
  | 'khac';

export interface Ingredient {
  id: string;
  name: string;
  group: IngredientGroup;
  staple?: boolean;
  aliases?: string[];
}

export type Cuisine = 'viet' | 'trung' | 'nhat' | 'han' | 'thai' | 'a-khac' | 'y' | 'phap' | 'my' | 'au-khac';

export type DishKind = 'mon-chinh' | 'mon-phu' | 'canh-sup' | 'trang-mieng' | 'do-uong';

export interface RecipeItem {
  ingredientId?: string;
  name: string;
  amount: string;
}

export interface Recipe {
  servings: number;
  items: RecipeItem[];
  steps: string[];
  safetyNote?: string;
}

export interface Dish {
  id: string;
  name: string;
  cuisine: Cuisine;
  kind: DishKind;
  emoji: string;
  description: string;
  /** id nguyên liệu chính */
  ingredients: string[];
  minutes: number;
  difficulty: 1 | 2 | 3;
  recipe?: Recipe;
}

export const CUISINE_LABEL: Record<Cuisine, string> = {
  viet: 'Việt Nam',
  trung: 'Trung Hoa',
  nhat: 'Nhật Bản',
  han: 'Hàn Quốc',
  thai: 'Thái Lan',
  'a-khac': 'Châu Á',
  y: 'Ý',
  phap: 'Pháp',
  my: 'Mỹ',
  'au-khac': 'Châu Âu',
};

export const GROUP_LABEL: Record<IngredientGroup, string> = {
  thit: 'Thịt',
  'hai-san': 'Hải sản',
  'rau-cu': 'Rau củ',
  'trung-sua': 'Trứng & sữa',
  'tinh-bot': 'Tinh bột',
  'dau-hat': 'Đậu & hạt',
  'trai-cay': 'Trái cây',
  'gia-vi': 'Gia vị',
  khac: 'Khác',
};
