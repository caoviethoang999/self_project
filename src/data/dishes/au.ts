import type { Dish } from '../types';

export const EUROPEAN: Dish[] = [
  {
    id: 'spaghetti-carbonara', name: 'Spaghetti Carbonara', cuisine: 'y', kind: 'mon-chinh', emoji: '🍝',
    description: 'Mì Ý quyện trứng, phô mai và thịt xông khói, béo ngậy không cần kem.',
    ingredients: ['mi-y', 'trung', 'thit-xong-khoi', 'pho-mai'], minutes: 25, difficulty: 2,
    recipe: {
      servings: 2,
      items: [
        { ingredientId: 'mi-y', name: 'Spaghetti', amount: '200 g' },
        { ingredientId: 'thit-xong-khoi', name: 'Thịt xông khói thái miếng nhỏ', amount: '100 g' },
        { ingredientId: 'trung', name: 'Trứng', amount: '2 quả + 1 lòng đỏ' },
        { ingredientId: 'pho-mai', name: 'Phô mai Parmesan/Pecorino bào', amount: '50 g' },
        { ingredientId: 'tieu', name: 'Tiêu xay', amount: '1 muỗng cà phê' },
        { ingredientId: 'muoi', name: 'Muối (luộc mì)', amount: '1 muỗng canh' },
      ],
      steps: [
        'Luộc mì trong nồi nước sôi có muối theo thời gian trên bao bì. Giữ lại 1 chén nước luộc mì.',
        'Trong lúc luộc, đánh trứng, lòng đỏ, phô mai và tiêu thành hỗn hợp sệt.',
        'Áp chảo thịt xông khói không cần dầu đến khi giòn mép, tắt bếp.',
        'Cho mì vừa vớt vào chảo thịt, đảo cho thấm mỡ. Để chảo nguội bớt khoảng 1 phút.',
        'Đổ hỗn hợp trứng vào, đảo liên tục, thêm dần nước luộc mì đến khi sốt mịn, sánh như kem.',
      ],
      safetyNote:
        'Sốt chín nhờ nhiệt của mì nóng. Nếu nấu cho trẻ nhỏ, người già, phụ nữ mang thai, hãy đặt chảo lên lửa nhỏ và đảo đến khi sốt đặc lại rõ rệt.',
    },
  },
  {
    id: 'spaghetti-bolognese', name: 'Spaghetti Bolognese', cuisine: 'y', kind: 'mon-chinh', emoji: '🍝',
    description: 'Mì Ý sốt thịt bò băm hầm cà chua, hành tây, cà rốt.',
    ingredients: ['mi-y', 'thit-xay', 'ca-chua', 'hanh-tay', 'ca-rot'], minutes: 60, difficulty: 2,
  },
  {
    id: 'salad-caesar', name: 'Salad Caesar', cuisine: 'my', kind: 'mon-phu', emoji: '🥗',
    description: 'Xà lách giòn trộn sốt Caesar, bánh mì nướng giòn và phô mai bào.',
    ingredients: ['xa-lach', 'banh-mi', 'pho-mai', 'trung', 'chanh'], minutes: 20, difficulty: 1,
  },
  {
    id: 'sup-kem-nam', name: 'Súp kem nấm', cuisine: 'phap', kind: 'canh-sup', emoji: '🍄',
    description: 'Súp nấm xay mịn với bơ, hành tây và kem tươi.',
    ingredients: ['nam', 'hanh-tay', 'bo', 'kem-tuoi'], minutes: 35, difficulty: 2,
  },
  {
    id: 'khoai-tay-nghien', name: 'Khoai tây nghiền', cuisine: 'phap', kind: 'mon-phu', emoji: '🥔',
    description: 'Khoai tây luộc nghiền với bơ và sữa, mịn và béo.',
    ingredients: ['khoai-tay', 'bo', 'sua-tuoi'], minutes: 30, difficulty: 1,
  },
  {
    id: 'bo-bit-tet', name: 'Bò bít tết', cuisine: 'my', kind: 'mon-chinh', emoji: '🥩',
    description: 'Thăn bò áp chảo lửa lớn với bơ, tỏi, ăn kèm khoai tây.',
    ingredients: ['thit-bo', 'bo', 'khoai-tay'], minutes: 30, difficulty: 2,
  },
  {
    id: 'trung-omelette', name: 'Trứng Omelette kiểu Pháp', cuisine: 'phap', kind: 'mon-chinh', emoji: '🍳',
    description: 'Trứng cuộn mềm mịn với bơ, nhân phô mai hoặc nấm.',
    ingredients: ['trung', 'bo', 'pho-mai'], minutes: 10, difficulty: 2,
  },
];
