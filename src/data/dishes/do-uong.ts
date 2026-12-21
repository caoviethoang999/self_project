import type { Dish } from '../types';

export const DRINKS: Dish[] = [
  {
    id: 'ca-phe-sua-da', name: 'Cà phê sữa đá', cuisine: 'viet', kind: 'do-uong', emoji: '☕',
    description: 'Cà phê phin đậm đặc pha sữa đặc, uống với đá.',
    ingredients: ['ca-phe', 'sua-dac', 'da'], minutes: 10, difficulty: 1,
    recipe: {
      servings: 1,
      items: [
        { ingredientId: 'ca-phe', name: 'Cà phê bột', amount: '2 muỗng canh (~20 g)' },
        { ingredientId: 'sua-dac', name: 'Sữa đặc', amount: '2–3 muỗng canh' },
        { ingredientId: 'nuoc', name: 'Nước sôi', amount: '70 ml' },
        { ingredientId: 'da', name: 'Đá viên', amount: '1 ly' },
      ],
      steps: [
        'Cho sữa đặc vào ly. Cho cà phê vào phin, lắc nhẹ cho mặt bột phẳng, đặt nắp gài lên.',
        'Rót khoảng 20 ml nước sôi để ủ bột 30 giây, rồi rót tiếp phần nước còn lại, đậy nắp.',
        'Đợi cà phê nhỏ giọt hết (4–5 phút), khuấy đều với sữa.',
        'Đổ sang ly có đá và thưởng thức.',
      ],
    },
  },
  {
    id: 'sinh-to-bo', name: 'Sinh tố bơ', cuisine: 'viet', kind: 'do-uong', emoji: '🥑',
    description: 'Bơ chín xay với sữa đặc và đá, sánh mịn béo ngậy.',
    ingredients: ['qua-bo', 'sua-dac', 'da'], minutes: 5, difficulty: 1,
  },
  {
    id: 'tra-chanh', name: 'Trà chanh', cuisine: 'viet', kind: 'do-uong', emoji: '🍋',
    description: 'Trà xanh pha chanh tươi, đường và đá, chua ngọt mát lạnh.',
    ingredients: ['tra', 'chanh', 'da'], minutes: 10, difficulty: 1,
  },
  {
    id: 'matcha-latte', name: 'Matcha latte', cuisine: 'nhat', kind: 'do-uong', emoji: '🍵',
    description: 'Bột matcha đánh tan với nước nóng, hoà cùng sữa tươi.',
    ingredients: ['matcha', 'sua-tuoi'], minutes: 5, difficulty: 1,
  },
  {
    id: 'nuoc-cam', name: 'Nước cam vắt', cuisine: 'au-khac', kind: 'do-uong', emoji: '🍊',
    description: 'Cam tươi vắt lấy nước, thêm chút đường và đá.',
    ingredients: ['cam'], minutes: 5, difficulty: 1,
  },
  {
    id: 'sinh-to-chuoi', name: 'Sinh tố chuối sữa chua', cuisine: 'au-khac', kind: 'do-uong', emoji: '🍌',
    description: 'Chuối xay với sữa chua và mật ong, đặc và thơm.',
    ingredients: ['chuoi', 'sua-chua', 'mat-ong'], minutes: 5, difficulty: 1,
  },
  {
    id: 'tra-sua-tran-chau', name: 'Trà sữa trân châu', cuisine: 'a-khac', kind: 'do-uong', emoji: '🧋',
    description: 'Trà đen pha sữa đậm vị, trân châu đen dẻo ngọt, uống với đá.',
    ingredients: ['tra', 'sua-dac', 'sua-tuoi', 'tran-chau', 'da'], minutes: 40, difficulty: 2,
    recipe: {
      servings: 2,
      items: [
        { ingredientId: 'tra', name: 'Trà đen (túi lọc)', amount: '2 túi' },
        { ingredientId: 'nuoc', name: 'Nước sôi', amount: '250 ml' },
        { ingredientId: 'tran-chau', name: 'Trân châu đen khô', amount: '60 g' },
        { ingredientId: 'duong', name: 'Đường (ngâm trân châu)', amount: '2 muỗng canh' },
        { ingredientId: 'sua-dac', name: 'Sữa đặc', amount: '3 muỗng canh' },
        { ingredientId: 'sua-tuoi', name: 'Sữa tươi', amount: '100 ml' },
        { ingredientId: 'da', name: 'Đá viên', amount: '2 ly' },
      ],
      steps: [
        'Luộc trân châu trong nồi nước sôi theo thời gian trên bao bì (thường 20–30 phút), khuấy để không dính.',
        'Tắt bếp, ủ thêm theo hướng dẫn đến khi trân châu trong và mềm hết lõi, vớt ra ngâm với đường.',
        'Ủ trà với nước sôi 5 phút, bỏ túi trà, khuấy tan sữa đặc rồi thêm sữa tươi.',
        'Cho trân châu vào ly, thêm đá, rót trà sữa lên và khuấy đều.',
      ],
    },
  },
  {
    id: 'cacao-sua-nong', name: 'Cacao sữa nóng', cuisine: 'au-khac', kind: 'do-uong', emoji: '🍫',
    description: 'Bột cacao hoà sữa tươi nóng, đậm vị, ấm bụng ngày lạnh.',
    ingredients: ['cacao', 'sua-tuoi'], minutes: 10, difficulty: 1,
    recipe: {
      servings: 1,
      items: [
        { ingredientId: 'cacao', name: 'Bột cacao nguyên chất', amount: '2 muỗng canh' },
        { ingredientId: 'duong', name: 'Đường', amount: '1–1,5 muỗng canh' },
        { ingredientId: 'sua-tuoi', name: 'Sữa tươi', amount: '250 ml' },
        { ingredientId: 'muoi', name: 'Muối', amount: '1 nhúm nhỏ' },
      ],
      steps: [
        'Cho cacao, đường, muối vào nồi nhỏ, thêm 3 muỗng canh sữa, khuấy thành hỗn hợp sệt mịn không vón.',
        'Đổ phần sữa còn lại vào, đun lửa nhỏ, khuấy liên tục đến khi nóng bốc hơi (không để sôi trào).',
        'Rót ra cốc, có thể thêm kem tươi đánh bông lên trên.',
      ],
    },
  },
  { id: 'bac-xiu', name: 'Bạc xỉu', cuisine: 'viet', kind: 'do-uong', emoji: '🥛', description: 'Nhiều sữa ít cà phê, ngọt béo, uống với đá.', ingredients: ['ca-phe', 'sua-dac', 'sua-tuoi', 'da'], minutes: 10, difficulty: 1 },
  { id: 'ca-phe-muoi', name: 'Cà phê muối', cuisine: 'viet', kind: 'do-uong', emoji: '☕', description: 'Cà phê phin phủ lớp kem sữa mằn mặn béo ngậy.', ingredients: ['ca-phe', 'kem-tuoi', 'sua-dac', 'da'], minutes: 10, difficulty: 1 },
  { id: 'nuoc-ep-dua-hau', name: 'Nước ép dưa hấu', cuisine: 'viet', kind: 'do-uong', emoji: '🍉', description: 'Dưa hấu ép lấy nước, ngọt mát, thêm chút đá.', ingredients: ['dua-hau', 'da'], minutes: 5, difficulty: 1 },
  { id: 'sinh-to-xoai', name: 'Sinh tố xoài', cuisine: 'viet', kind: 'do-uong', emoji: '🥭', description: 'Xoài chín xay với sữa chua và đá, thơm và sánh.', ingredients: ['xoai', 'sua-chua', 'da'], minutes: 5, difficulty: 1 },
  { id: 'sinh-to-dau', name: 'Sinh tố dâu tây', cuisine: 'viet', kind: 'do-uong', emoji: '🍓', description: 'Dâu tây xay với sữa tươi, sữa đặc và đá, chua ngọt.', ingredients: ['dau-tay', 'sua-tuoi', 'sua-dac', 'da'], minutes: 5, difficulty: 1 },
  { id: 'tra-gung-mat-ong', name: 'Trà gừng mật ong', cuisine: 'viet', kind: 'do-uong', emoji: '🍯', description: 'Gừng lát hãm nước sôi với mật ong và chanh, ấm cổ họng.', ingredients: ['gung', 'mat-ong', 'chanh'], minutes: 10, difficulty: 1 },
  { id: 'nuoc-dua-tuoi', name: 'Nước dừa dứa', cuisine: 'viet', kind: 'do-uong', emoji: '🥥', description: 'Nước dừa tươi pha dứa xay và đá, ngọt thanh.', ingredients: ['dua-nuoc', 'dua', 'da'], minutes: 5, difficulty: 1 },
  { id: 'lassi-xoai', name: 'Lassi xoài', cuisine: 'a-khac', kind: 'do-uong', emoji: '🥭', description: 'Đồ uống Ấn Độ từ sữa chua và xoài xay, béo và mát.', ingredients: ['xoai', 'sua-chua', 'sua-tuoi'], minutes: 5, difficulty: 1 },
  { id: 'nuoc-ep-tao-ca-rot', name: 'Nước ép táo cà rốt', cuisine: 'au-khac', kind: 'do-uong', emoji: '🍎', description: 'Táo và cà rốt ép tươi, ngọt nhẹ, nhiều vitamin.', ingredients: ['tao', 'ca-rot'], minutes: 10, difficulty: 1 },
  { id: 'milkshake-chuoi', name: 'Milkshake chuối', cuisine: 'my', kind: 'do-uong', emoji: '🍌', description: 'Chuối xay với sữa tươi, kem và đá, đặc mịn kiểu Mỹ.', ingredients: ['chuoi', 'sua-tuoi', 'kem-tuoi', 'da'], minutes: 5, difficulty: 1 },
];
