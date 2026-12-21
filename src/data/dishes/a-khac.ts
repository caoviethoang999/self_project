import type { Dish } from '../types';

export const ASIAN: Dish[] = [
  {
    id: 'trung-xao-ca-chua', name: 'Trứng xào cà chua', cuisine: 'trung', kind: 'mon-chinh', emoji: '🍳',
    description: 'Món nhà kiểu Trung Hoa: trứng mềm xốp quyện sốt cà chua chua ngọt.',
    ingredients: ['trung', 'ca-chua', 'hanh-la'], minutes: 15, difficulty: 1,
    recipe: {
      servings: 2,
      items: [
        { ingredientId: 'trung', name: 'Trứng', amount: '3 quả' },
        { ingredientId: 'ca-chua', name: 'Cà chua chín', amount: '2 quả' },
        { ingredientId: 'hanh-la', name: 'Hành lá', amount: '1 cây' },
        { ingredientId: 'duong', name: 'Đường', amount: '1 muỗng cà phê' },
        { ingredientId: 'muoi', name: 'Muối', amount: '1/2 muỗng cà phê' },
        { ingredientId: 'sot-ca-chua', name: 'Sốt cà chua (tuỳ chọn)', amount: '1 muỗng canh' },
        { ingredientId: 'dau-an', name: 'Dầu ăn', amount: '2 muỗng canh' },
      ],
      steps: [
        'Đánh trứng với chút muối. Cà chua cắt múi cau.',
        'Đun nóng 1 muỗng canh dầu, đổ trứng vào, đảo nhẹ đến khi vừa đông thì múc ra.',
        'Thêm dầu, xào cà chua đến khi mềm và ra nước, nêm đường, muối và sốt cà chua.',
        'Cho trứng trở lại chảo, đảo nhẹ 30 giây cho quyện. Rắc hành lá.',
      ],
    },
  },
  {
    id: 'tteokbokki', name: 'Tteokbokki', cuisine: 'han', kind: 'mon-chinh', emoji: '🌶️',
    description: 'Bánh gạo Hàn Quốc dẻo dai nấu trong sốt tương ớt cay ngọt.',
    ingredients: ['banh-gao', 'gochujang', 'hanh-la'], minutes: 25, difficulty: 1,
    recipe: {
      servings: 2,
      items: [
        { ingredientId: 'banh-gao', name: 'Bánh gạo', amount: '300 g' },
        { ingredientId: 'gochujang', name: 'Tương ớt Hàn', amount: '2 muỗng canh' },
        { ingredientId: 'nuoc-tuong', name: 'Nước tương', amount: '1 muỗng canh' },
        { ingredientId: 'duong', name: 'Đường', amount: '1 muỗng canh' },
        { ingredientId: 'toi', name: 'Tỏi băm', amount: '2 tép' },
        { ingredientId: 'nuoc', name: 'Nước', amount: '400 ml' },
        { ingredientId: 'hanh-la', name: 'Hành lá', amount: '2 cây' },
      ],
      steps: [
        'Nếu bánh gạo cứng, ngâm nước ấm 10 phút cho mềm rồi để ráo.',
        'Hoà tương ớt, nước tương, đường, tỏi vào nước trong chảo, đun sôi.',
        'Cho bánh gạo vào, đun lửa vừa 8–10 phút, đảo thường xuyên đến khi bánh mềm và sốt sánh lại.',
        'Thêm hành lá cắt khúc, đun thêm 1 phút rồi tắt bếp.',
      ],
    },
  },
  {
    id: 'kimchi-jjigae', name: 'Canh kim chi (Kimchi jjigae)', cuisine: 'han', kind: 'canh-sup', emoji: '🍲',
    description: 'Canh kim chi chua cay nấu với thịt heo và đậu hũ, ăn cùng cơm.',
    ingredients: ['kim-chi', 'thit-heo', 'dau-hu', 'hanh-la'], minutes: 30, difficulty: 1,
  },
  {
    id: 'ga-teriyaki', name: 'Gà Teriyaki', cuisine: 'nhat', kind: 'mon-chinh', emoji: '🍗',
    description: 'Đùi gà áp chảo da giòn, phủ sốt teriyaki bóng mặn ngọt.',
    ingredients: ['thit-ga', 'gung', 'mat-ong'], minutes: 30, difficulty: 1,
  },
  {
    id: 'sup-miso', name: 'Súp miso', cuisine: 'nhat', kind: 'canh-sup', emoji: '🥣',
    description: 'Súp Nhật thanh nhẹ với tương miso, đậu hũ non và hành lá.',
    ingredients: ['miso', 'dau-hu', 'hanh-la'], minutes: 15, difficulty: 1,
  },
  {
    id: 'pad-thai', name: 'Pad Thái', cuisine: 'thai', kind: 'mon-chinh', emoji: '🍤',
    description: 'Phở xào kiểu Thái với tôm, trứng, giá, đậu phộng và chanh.',
    ingredients: ['banh-pho', 'tom', 'trung', 'gia-do', 'dau-phong', 'chanh'], minutes: 35, difficulty: 2,
  },
  {
    id: 'tom-yum', name: 'Lẩu/Canh Tom Yum', cuisine: 'thai', kind: 'canh-sup', emoji: '🦐',
    description: 'Canh tôm chua cay thơm sả, chanh và ớt.',
    ingredients: ['tom', 'sa', 'nam', 'chanh', 'ot'], minutes: 30, difficulty: 2,
  },
  {
    id: 'ma-po-dau-hu', name: 'Đậu hũ Tứ Xuyên (Mapo)', cuisine: 'trung', kind: 'mon-chinh', emoji: '🌶️',
    description: 'Đậu hũ mềm nấu với thịt băm trong sốt cay tê đặc trưng Tứ Xuyên.',
    ingredients: ['dau-hu', 'thit-xay', 'tuong-ot', 'hanh-la'], minutes: 25, difficulty: 2,
  },
  {
    id: 'ca-ri-ga', name: 'Cà ri gà', cuisine: 'a-khac', kind: 'mon-chinh', emoji: '🍛',
    description: 'Gà, khoai tây, cà rốt nấu cà ri với nước cốt dừa, ăn với bánh mì hoặc bún.',
    ingredients: ['thit-ga', 'khoai-tay', 'ca-rot', 'ca-ri', 'nuoc-cot-dua', 'sa'], minutes: 60, difficulty: 2,
  },
  {
    id: 'mi-xao-bo', name: 'Mì xào bò', cuisine: 'trung', kind: 'mon-chinh', emoji: '🍝',
    description: 'Mì trứng xào lửa lớn với thịt bò, cải thìa và dầu hào.',
    ingredients: ['mi-trung', 'thit-bo', 'cai-thia', 'dau-hao'], minutes: 25, difficulty: 2,
  },
];
