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
  /**
   * Nguyên liệu chung chứa thứ này: có "Thịt gà" thì coi như có "Ức gà".
   * Chiều ngược lại (có ức gà → làm được món ghi chung) chỉ áp dụng cho nguyên liệu đầu danh sách.
   */
  parents?: string[];
}

export type Cuisine = 'viet' | 'trung' | 'nhat' | 'han' | 'thai' | 'a-khac' | 'y' | 'phap' | 'my' | 'au-khac' | 'an-do' | 'trung-dong' | 'chau-phi' | 'my-latin' | 'uc';

export type DishKind = 'mon-chinh' | 'mon-phu' | 'canh-sup' | 'trang-mieng' | 'do-uong';

export interface RecipeItem {
  ingredientId?: string;
  name: string;
  amount: string;
}

export interface SourceLink {
  name: string;
  url: string;
}

export interface DishImage {
  /** ảnh nhúng trực tiếp từ bài công thức nguồn */
  url: string;
  /** tên trang sở hữu ảnh */
  credit: string;
  /** bài gốc chứa ảnh */
  pageUrl: string;
}

export interface Recipe {
  servings: number;
  items: RecipeItem[];
  steps: string[];
  safetyNote?: string;
  /** nguồn chính: định lượng lấy theo trang này */
  source?: SourceLink;
  /** 2–3 trang tham khảo khác */
  alternatives?: SourceLink[];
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
  image?: DishImage;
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
  'an-do': 'Ấn Độ',
  'trung-dong': 'Trung Đông',
  'chau-phi': 'Châu Phi',
  'my-latin': 'Mỹ Latinh',
  uc: 'Úc & New Zealand',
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
