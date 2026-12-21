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
];
