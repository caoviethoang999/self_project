import { CUISINE_LABEL, type Dish } from './types';

/* ---------- Món mặn / món ngọt ---------- */

/** Món ghi là món phụ (bữa sáng) nhưng vị ngọt. */
const SWEET_IDS = new Set(['yen-mach-qua-dem', 'granola']);

export const isSweet = (d: Dish): boolean => d.kind === 'trang-mieng' || SWEET_IDS.has(d.id);

/* ---------- Nguyên liệu chính ---------- */

export type MainId = 'ga' | 'vit' | 'heo' | 'bo' | 'cuu' | 'ca' | 'tom-cua-muc' | 'xuc-xich' | 'trung' | 'dau-hu' | 'mi-bun' | 'com-xoi';

export const MAINS: { id: MainId; name: string }[] = [
  { id: 'ga', name: 'Thịt gà' },
  { id: 'vit', name: 'Thịt vịt' },
  { id: 'heo', name: 'Thịt heo (lợn)' },
  { id: 'bo', name: 'Thịt bò' },
  { id: 'cuu', name: 'Thịt cừu, dê' },
  { id: 'ca', name: 'Cá' },
  { id: 'tom-cua-muc', name: 'Tôm, cua, mực' },
  { id: 'xuc-xich', name: 'Xúc xích, thịt nguội' },
  { id: 'trung', name: 'Trứng' },
  { id: 'dau-hu', name: 'Đậu hũ' },
  { id: 'mi-bun', name: 'Mì, bún, phở' },
  { id: 'com-xoi', name: 'Cơm, xôi' },
];

const MAIN_INGREDIENTS: Record<MainId, string[]> = {
  ga: ['thit-ga', 'uc-ga', 'dui-ga', 'canh-ga', 'ga-nguyen-con', 'ga-xay'],
  vit: ['thit-vit'],
  heo: ['thit-heo', 'ba-chi', 'vai-heo', 'than-heo', 'gio-heo', 'xa-xiu', 'suon-heo', 'heo-xay'],
  bo: ['thit-bo', 'bo-xay', 'bap-nam-bo', 'suon-bo', 'than-bo'],
  cuu: ['thit-cuu', 'thit-de'],
  ca: ['ca-hoi', 'ca-phi-le', 'ca-ngu', 'ca-ngu-hop'],
  'tom-cua-muc': ['tom', 'tom-hum', 'cua', 'muc', 'bach-tuoc', 'ngheu', 'so-diep'],
  'xuc-xich': ['xuc-xich', 'lap-xuong', 'giam-bong', 'thit-xong-khoi', 'cha-lua', 'thit-hop'],
  trung: ['trung'],
  'dau-hu': ['dau-hu'],
  'mi-bun': ['mi-goi', 'mi-y', 'nui', 'la-lasagna', 'bun', 'banh-pho', 'mi-trung', 'mi-ramen', 'mien', 'mi-udon', 'mi-soba', 'hu-tieu'],
  'com-xoi': ['com', 'gao', 'gao-nep'],
};

/** Chè nào cũng có nếp, bánh nào cũng có trứng: các nhóm này chỉ tính món mặn. */
const SAVORY_ONLY = new Set<MainId>(['trung', 'com-xoi']);

export function mainsOf(d: Dish): Set<MainId> {
  const out = new Set<MainId>();
  const savory = !isSweet(d) && d.kind !== 'do-uong';
  for (const { id } of MAINS) {
    if (SAVORY_ONLY.has(id) && !savory) continue;
    if (MAIN_INGREDIENTS[id].some((x) => d.ingredients.includes(x))) out.add(id);
  }
  // "Thịt bò và heo xay" chỉ mang một mã, nên đọc thêm tên để xếp vào cả hai nhóm.
  for (const item of d.recipe?.items ?? []) {
    if (!item.ingredientId || !d.ingredients.includes(item.ingredientId) || !/xay/i.test(item.name)) continue;
    if (!['bo-xay', 'heo-xay', 'ga-xay', 'thit-xay'].includes(item.ingredientId)) continue;
    if (/bò/i.test(item.name)) out.add('bo');
    if (/heo/i.test(item.name)) out.add('heo');
    if (/gà/i.test(item.name)) out.add('ga');
  }
  // Trứng chỉ để kết dính nhân thịt hay nhào bột thì không phải món trứng.
  const eggIsMinor = (['ga', 'vit', 'heo', 'bo', 'cuu', 'ca', 'tom-cua-muc'] as MainId[]).some((m) => out.has(m)) || d.ingredients.includes('bot-mi');
  if (eggIsMinor && !/trứng/i.test(d.name)) out.delete('trung');
  return out;
}

/* ---------- Quốc gia ---------- */

export type Region = 'Châu Á' | 'Châu Âu' | 'Châu Mỹ' | 'Trung Đông, châu Phi, châu Úc';

/** Mã trùng với `Cuisine` là nhóm có sẵn; các mã khác được tách ra bằng COUNTRY_OF_DISH. */
export const COUNTRIES: { id: string; name: string; region: Region }[] = [
  { id: 'viet', name: 'Việt Nam', region: 'Châu Á' },
  { id: 'trung', name: 'Trung Hoa', region: 'Châu Á' },
  { id: 'nhat', name: 'Nhật Bản', region: 'Châu Á' },
  { id: 'han', name: 'Hàn Quốc', region: 'Châu Á' },
  { id: 'thai', name: 'Thái Lan', region: 'Châu Á' },
  { id: 'an-do', name: 'Ấn Độ', region: 'Châu Á' },
  { id: 'philippines', name: 'Philippines', region: 'Châu Á' },
  { id: 'indonesia', name: 'Indonesia', region: 'Châu Á' },
  { id: 'malaysia', name: 'Malaysia & Singapore', region: 'Châu Á' },
  { id: 'a-khac', name: 'Châu Á (khác)', region: 'Châu Á' },
  { id: 'y', name: 'Ý', region: 'Châu Âu' },
  { id: 'phap', name: 'Pháp', region: 'Châu Âu' },
  { id: 'anh', name: 'Anh, Scotland & Wales', region: 'Châu Âu' },
  { id: 'hy-lap', name: 'Hy Lạp', region: 'Châu Âu' },
  { id: 'tay-ban-nha', name: 'Tây Ban Nha', region: 'Châu Âu' },
  { id: 'duc', name: 'Đức', region: 'Châu Âu' },
  { id: 'ao', name: 'Áo', region: 'Châu Âu' },
  { id: 'bo-dao-nha', name: 'Bồ Đào Nha', region: 'Châu Âu' },
  { id: 'ireland', name: 'Ireland', region: 'Châu Âu' },
  { id: 'hungary', name: 'Hungary', region: 'Châu Âu' },
  { id: 'thuy-si', name: 'Thuỵ Sĩ', region: 'Châu Âu' },
  { id: 'nga', name: 'Nga', region: 'Châu Âu' },
  { id: 'ukraine', name: 'Ukraine', region: 'Châu Âu' },
  { id: 'ba-lan', name: 'Ba Lan', region: 'Châu Âu' },
  { id: 'bac-au', name: 'Bắc Âu', region: 'Châu Âu' },
  { id: 'ha-lan', name: 'Hà Lan', region: 'Châu Âu' },
  { id: 'bi', name: 'Bỉ', region: 'Châu Âu' },
  { id: 'au-khac', name: 'Châu Âu (khác)', region: 'Châu Âu' },
  { id: 'my', name: 'Mỹ', region: 'Châu Mỹ' },
  { id: 'mexico', name: 'Mexico', region: 'Châu Mỹ' },
  { id: 'canada', name: 'Canada', region: 'Châu Mỹ' },
  { id: 'argentina', name: 'Argentina', region: 'Châu Mỹ' },
  { id: 'brazil', name: 'Brazil', region: 'Châu Mỹ' },
  { id: 'peru', name: 'Peru', region: 'Châu Mỹ' },
  { id: 'cuba', name: 'Cuba', region: 'Châu Mỹ' },
  { id: 'jamaica', name: 'Jamaica', region: 'Châu Mỹ' },
  { id: 'my-latin', name: 'Mỹ Latinh (khác)', region: 'Châu Mỹ' },
  { id: 'tho-nhi-ky', name: 'Thổ Nhĩ Kỳ', region: 'Trung Đông, châu Phi, châu Úc' },
  { id: 'israel', name: 'Israel & Do Thái', region: 'Trung Đông, châu Phi, châu Úc' },
  { id: 'trung-dong', name: 'Trung Đông', region: 'Trung Đông, châu Phi, châu Úc' },
  { id: 'maroc', name: 'Maroc', region: 'Trung Đông, châu Phi, châu Úc' },
  { id: 'nam-phi', name: 'Nam Phi', region: 'Trung Đông, châu Phi, châu Úc' },
  { id: 'chau-phi', name: 'Châu Phi (khác)', region: 'Trung Đông, châu Phi, châu Úc' },
  { id: 'uc', name: CUISINE_LABEL.uc, region: 'Trung Đông, châu Phi, châu Úc' },
];

const BY_COUNTRY: Record<string, string> = {
  philippines: 'ga-adobo sinigang pancit lumpia halo-halo turon kare-kare ga-inasal pandesal banh-ube banh-flan banh-khoai-mi bibingka champorado sisig lechon-kawali bicol-express kaldereta afritada ga-tinola arroz-caldo tortang-talong bistek tapsilog pancit-palabok biko puto palitaw maja-blanca pork-menudo ube-halaya laing crispy-pata mechado tocino longganisa ensaymada',
  indonesia: 'mi-tron-indomie nasi-goreng ga-satay rendang',
  malaysia: 'roti-canai laksa-tom com-ga-hai-nam hokkien-mee kaya-toast bak-kut-teh mee-goreng banh-dua-nhan-mut',
  anh: 'fish-and-chips cottage-pie beef-wellington scones sticky-toffee-pudding yorkshire-pudding bangers-and-mash toad-in-the-hole shepherds-pie crumble-tao banoffee-pie trifle hot-cross-buns mince-pies flapjack scotch-egg shortbread cornish-pasty welsh-rarebit bubble-and-squeak crumpets steak-pie espresso-martini gin-tonic victoria-sponge bakewell-tart eton-mess welsh-cakes lemon-drizzle sup-lo-sot-pho-mai battenberg cranachan hot-toddy roast-beef bara-brith summer-pudding spotted-dick cullen-skink',
  'hy-lap': 'moussaka salad-hy-lap souvlaki tzatziki spanakopita gyros pastitsio sup-ga-chanh-hy-lap cuu-nuong-hy-lap keftedes tom-saganaki frappe-hy-lap bach-tuoc-hy-lap gemista sup-dau-trang-hy-lap khoai-tay-chanh-hy-lap loukoumades ga-nuong-hy-lap souvlaki-ga spanakorizo tiropita stifado melomakarona kourabiedes galaktoboureko cuu-kleftiko briam gigantes-plaki koulourakia tsoureki giouvetsi soutzoukakia portokalopita melitzanosalata',
  'tay-ban-nha': 'paella gazpacho tortilla-tay-ban-nha patatas-bravas churros tom-toi-tay-ban-nha croquetas sot-romesco sangria salmorejo basque-cheesecake crema-catalana pan-con-tomate',
  duc: 'currywurst pretzel salad-khoai-tay-duc banh-rung-den bratwurst stollen banh-vien-khoai-tay-duc lebkuchen sauerbraten rouladen apfelkuchen bienenstich spaetzle maultaschen',
  ao: 'schnitzel strudel-tao linzer-torte sachertorte kaiserschmarrn vanillekipferl',
  'bo-dao-nha': 'caldo-verde piri-piri-ga pastel-de-nata bacalhau-a-bras',
  ireland: 'irish-stew colcannon soda-bread irish-coffee',
  hungary: 'goulash-hungary ga-paprikash nokedli-trung langos',
  'thuy-si': 'fondue-pho-mai rosti',
  nga: 'bo-stroganoff blini salad-nga syrniki pelmeni medovik',
  ukraine: 'borscht ga-kiev varenyky',
  'ba-lan': 'pierogi paczki banh-khoai-tay-ba-lan',
  'bac-au': 'thit-vien-thuy-dien gravlax aebleskiver banh-bach-dau-khau kladdkaka semla frikadeller danish-pastry pepparkakor',
  mexico:
    'tacos-bo guacamole quesadilla burrito enchiladas chilaquiles pozole fajitas-ga nachos carnitas tamales elote tres-leches birria-tacos albondigas tacos-al-pastor tacos-ca sup-tortilla huevos-rancheros flautas pico-de-gallo conchas tostada-bo chiles-rellenos ga-sot-mole barbacoa carne-asada horchata agua-fresca com-do-mexico salsa-verde ga-tinga champurrado margarita paloma chocoflan polvorones chile-verde taquitos sopes arroz-con-leche pan-de-muerto esquites michelada',
  'ha-lan': 'stroopwafel speculaas bitterballen',
  bi: 'waffle-bi vem-sot-vang-trang carbonnade',
  canada: 'poutine bagel tourtiere butter-tarts nanaimo-bars',
  argentina: 'empanadas chimichurri-bo alfajores choripan milanesa',
  brazil: 'pao-de-queijo brigadeiro feijoada coxinha caipirinha',
  peru: 'ceviche lomo-saltado ga-nuong-peru pisco-sour',
  cuba: 'sandwich-cuba picadillo mojito-khong-con ropa-vieja tostones daiquiri',
  jamaica: 'ga-jerk rice-and-peas ca-ri-de patty-jamaica',
  'tho-nhi-ky': 'kebab-adana menemen imam-bayildi trung-tho-nhi-ky simit lahmacun keo-tho-nhi-ky',
  israel: 'banh-khoai-tay-chien babka-socola salad-israel challah rugelach sup-matzo-ball sufganiyot',
  maroc: 'tagine-ga tagine-cuu kefta-tagine',
  'nam-phi': 'bobotie malva-pudding bunny-chow koeksisters chakalaka',
};

export const COUNTRY_OF_DISH: Record<string, string> = Object.fromEntries(
  Object.entries(BY_COUNTRY).flatMap(([country, ids]) => ids.split(' ').map((id) => [id, country])),
);

const COUNTRY_NAME = new Map(COUNTRIES.map((c) => [c.id, c.name]));

export const countryOf = (d: Dish): string => COUNTRY_OF_DISH[d.id] ?? d.cuisine;

/** Tên hiện trên thẻ kết quả. */
export const countryLabel = (d: Dish): string =>
  COUNTRY_OF_DISH[d.id] ? COUNTRY_NAME.get(COUNTRY_OF_DISH[d.id])! : CUISINE_LABEL[d.cuisine];
