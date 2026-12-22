import type { Dish, RecipeItem } from './types';

/**
 * Công thức ghi tên cụ thể ("Ức gà", "Parmesan") nhưng gắn mã chung ("thit-ga", "pho-mai").
 * Bảng này đổi sang mã cụ thể để tủ lạnh chọn được chi tiết hơn.
 * Tên có nhiều thứ ("Cheddar và parmesan") thì lấy thứ được nhắc trước.
 */
const SPECIFIC: Record<string, [id: string, name: RegExp][]> = {
  'thit-ga': [
    ['uc-ga', /ức|phi lê gà|thăn gà/i],
    ['dui-ga', /đùi|tỏi gà/i],
    ['canh-ga', /cánh/i],
    ['ga-nguyen-con', /nguyên con|gà tơ/i],
  ],
  'thit-xay': [
    ['bo-xay', /bò/i],
    ['heo-xay', /heo/i],
    ['ga-xay', /gà/i],
  ],
  'thit-heo': [
    ['ba-chi', /ba chỉ/i],
    ['vai-heo', /vai/i],
    ['than-heo', /thăn|cốt lết/i],
    ['gio-heo', /giò/i],
    ['xa-xiu', /xá xíu/i],
  ],
  'thit-bo': [
    ['bo-xay', /xay/i],
    ['bap-nam-bo', /bắp|nạm|gầu|đuôi/i],
    ['suon-bo', /sườn/i],
    ['than-bo', /thăn(?! vai)|ribeye|flat iron/i],
  ],
  'xuc-xich': [
    ['lap-xuong', /lạp xưởng/i],
    ['giam-bong', /giăm bông|prosciutto|salami/i],
  ],
  'pho-mai': [
    ['mozzarella', /mozzarella|provol/i],
    ['parmesan', /parmesan|pecorino|grana padano/i],
    ['cheddar', /cheddar|monterey/i],
    ['pho-mai-kem', /cream cheese|phô mai kem/i],
    ['mascarpone', /mascarpone/i],
    ['halloumi', /halloumi/i],
    ['feta', /feta/i],
    ['ricotta', /ricotta/i],
    ['gruyere', /gruyère|emmentaler|comté/i],
  ],
  nam: [
    ['nam-huong', /nấm hương/i],
    ['nam-meo', /nấm mèo/i],
    ['nam-kim-cham', /kim châm/i],
    ['nam-mo', /nấm (mỡ|nâu)/i],
    ['nam-so', /nấm sò/i],
  ],
  'rau-thom': [
    ['hung-que', /húng quế/i],
    ['ngo', /ngò/i],
    ['mui-tay', /mùi tây/i],
    ['bac-ha', /bạc hà/i],
    ['thi-la', /thì là/i],
    ['tia-to', /tía tô/i],
    ['rau-ram', /rau răm/i],
  ],
  com: [['gao', /gạo/i]],
  'mi-y': [
    ['nui', /nui|macaroni|penne|rigatoni|ziti|orecchiette/i],
    ['la-lasagna', /lasagna/i],
  ],
  'banh-mi': [
    ['banh-pita', /pita|bánh dẹt/i],
    ['banh-burger', /burger|hot dog/i],
  ],
  'dau-do': [['dau-than', /đậu thận/i]],
  'mi-trung': [['mi-ramen', /ramen|yakisoba/i]],
};

/** Nguyên liệu trước đây chỉ ghi bằng chữ, nay chọn được trong tủ lạnh. */
const UNTAGGED: [id: string, name: RegExp][] = [
  ['kem-chua', /^kem chua/i],
  ['nho-kho', /^nho khô/i],
  ['tom-kho', /^tôm khô/i],
  ['ca-com', /^cá cơm/i],
  ['thit-de', /^thịt dê/i],
  ['thit-hop', /^thịt hộp/i],
  ['cu-san', /^củ sắn/i],
  ['cu-sen', /^củ sen/i],
  ['cu-nang', /^củ năng/i],
  ['cu-cai-do', /^củ cải đỏ/i],
  ['khoai-mi', /^khoai mì/i],
  ['khoai-mon', /^khoai (môn|mỡ)/i],
  ['mang', /^măng(?! (tây|cụt))/i],
  ['he', /^hẹ$/i],
  ['toi-tay', /^tỏi tây/i],
  ['la-dua', /^lá dứa/i],
  ['la-lot', /^lá lốt/i],
  ['la-chanh', /^lá chanh/i],
  ['rieng', /^riềng/i],
  ['atiso', /^(tim )?atisô/i],
  ['dua-cai', /^dưa cải/i],
  ['dua-chuot-muoi', /^dưa chuột muối/i],
  ['capers', /capers/i],
  ['dao', /^đào($| )/i],
  ['kiwi', /^kiwi/i],
  ['le', /^lê /i],
  ['viet-quat', /^việt quất/i],
  ['mam-xoi', /^mâm xôi/i],
  ['anh-dao', /^anh đào/i],
  ['cha-la', /^chà là/i],
  ['mit', /^mít/i],
  ['dua-nao', /^dừa (nạo|sợi)/i],
  ['yen-mach', /^yến mạch/i],
  ['hat-chia', /^hạt chia/i],
  ['hat-phi', /^(bột )?hạt phỉ/i],
  ['hat-thong', /^hạt thông/i],
  ['hat-de-cuoi', /^hạt dẻ cười/i],
  ['hat-sen', /^hạt sen/i],
  ['ho-dao', /^hồ đào/i],
  ['dau-trang', /^đậu trắng/i],
  ['mi-soba', /^mì soba/i],
  ['konnyaku', /^(miến|mì )?\s*(konnyaku|konjac)/i],
  ['bot-bang', /^bột báng/i],
  ['kem-vani', /^kem vani/i],
  ['sua-dau-nanh', /^sữa đậu nành/i],
  ['sua-hanh-nhan', /^sữa hạnh nhân/i],
  ['siro-phong', /^siro phong/i],
  ['mut-trai-cay', /^mứt/i],
  ['bia', /^bia/i],
];

const OPTIONAL = /tuỳ chọn/i;

function specificId(item: RecipeItem): string | undefined {
  if (!item.ingredientId) {
    return OPTIONAL.test(item.name) ? undefined : UNTAGGED.find(([, re]) => re.test(item.name))?.[0];
  }
  let best: { id: string; at: number } | undefined;
  for (const [id, re] of SPECIFIC[item.ingredientId] ?? []) {
    const at = item.name.search(re);
    if (at >= 0 && (!best || at < best.at)) best = { id, at };
  }
  return best?.id ?? item.ingredientId;
}

/** Trả về món với mã nguyên liệu chi tiết, ở cả danh sách chính lẫn từng dòng công thức. */
export function refineDish(dish: Dish): Dish {
  if (!dish.recipe) return dish;
  const main = new Set(dish.ingredients);
  const replaced = new Map<string, string[]>();
  const added: string[] = [];

  const items = dish.recipe.items.map((item) => {
    const id = specificId(item);
    if (item.ingredientId) replaced.set(item.ingredientId, [...(replaced.get(item.ingredientId) ?? []), id!]);
    else if (id) added.push(id);
    return id === item.ingredientId ? item : { ...item, ingredientId: id };
  });

  const ingredients = [...new Set([...[...main].flatMap((id) => replaced.get(id) ?? [id]), ...added])];
  return { ...dish, ingredients, recipe: { ...dish.recipe, items } };
}
