import type { Dish } from '../types';

export const VIET: Dish[] = [
  {
    id: 'com-chien-trung', name: 'Cơm chiên trứng', cuisine: 'viet', kind: 'mon-chinh', emoji: '🍳',
    description: 'Cơm nguội chiên với trứng và hành lá, tơi hạt, thơm mùi nước mắm.',
    ingredients: ['com', 'trung', 'hanh-la'], minutes: 15, difficulty: 1,
    recipe: {
      servings: 2,
      items: [
        { ingredientId: 'com', name: 'Cơm nguội', amount: '2 chén' },
        { ingredientId: 'trung', name: 'Trứng', amount: '2 quả' },
        { ingredientId: 'hanh-la', name: 'Hành lá', amount: '2 cây' },
        { ingredientId: 'toi', name: 'Tỏi băm', amount: '2 tép' },
        { ingredientId: 'nuoc-mam', name: 'Nước mắm', amount: '1 muỗng canh' },
        { ingredientId: 'dau-an', name: 'Dầu ăn', amount: '2 muỗng canh' },
        { ingredientId: 'tieu', name: 'Tiêu', amount: '1 ít' },
      ],
      steps: [
        'Bóp tơi cơm nguội. Đánh tan trứng. Hành lá thái nhỏ, tách phần đầu trắng và phần lá.',
        'Phi thơm tỏi và đầu hành với dầu trên lửa lớn.',
        'Cho trứng vào, đảo nhanh đến khi trứng vừa đông thì cho cơm vào đảo đều.',
        'Nêm nước mắm theo thành chảo, đảo 3–4 phút đến khi cơm khô, tơi và nóng đều.',
        'Tắt bếp, rắc hành lá và tiêu.',
      ],
    },
  },
  {
    id: 'canh-ca-chua-trung', name: 'Canh cà chua trứng', cuisine: 'viet', kind: 'canh-sup', emoji: '🍅',
    description: 'Canh chua nhẹ từ cà chua, trứng đánh tan thành vân mịn.',
    ingredients: ['ca-chua', 'trung', 'hanh-la'], minutes: 15, difficulty: 1,
    recipe: {
      servings: 3,
      items: [
        { ingredientId: 'ca-chua', name: 'Cà chua', amount: '2 quả' },
        { ingredientId: 'trung', name: 'Trứng', amount: '2 quả' },
        { ingredientId: 'hanh-la', name: 'Hành lá', amount: '2 cây' },
        { ingredientId: 'hanh-tim', name: 'Hành tím', amount: '1 củ' },
        { ingredientId: 'nuoc', name: 'Nước', amount: '700 ml' },
        { ingredientId: 'nuoc-mam', name: 'Nước mắm', amount: '1 muỗng canh' },
        { ingredientId: 'dau-an', name: 'Dầu ăn', amount: '1 muỗng canh' },
      ],
      steps: [
        'Cà chua bổ múi cau, hành tím băm, hành lá thái khúc. Đánh tan trứng.',
        'Phi hành tím với dầu, cho cà chua vào xào mềm, thêm chút muối.',
        'Đổ nước vào, đun sôi 3–4 phút. Nêm nước mắm.',
        'Hạ lửa nhỏ, rót trứng thành dòng mảnh vào nồi, chờ 10 giây rồi khuấy nhẹ một vòng.',
        'Khi trứng đông hết thì cho hành lá, tắt bếp.',
      ],
    },
  },
  {
    id: 'ga-kho-gung', name: 'Gà kho gừng', cuisine: 'viet', kind: 'mon-chinh', emoji: '🍗',
    description: 'Gà kho mặn ngọt với gừng sợi, nước kho sánh, ăn với cơm nóng.',
    ingredients: ['thit-ga', 'gung'], minutes: 45, difficulty: 2,
    recipe: {
      servings: 3,
      items: [
        { ingredientId: 'thit-ga', name: 'Đùi gà chặt miếng vừa', amount: '500 g' },
        { ingredientId: 'gung', name: 'Gừng thái sợi', amount: '1 củ (~30 g)' },
        { ingredientId: 'hanh-tim', name: 'Hành tím băm', amount: '2 củ' },
        { ingredientId: 'toi', name: 'Tỏi băm', amount: '3 tép' },
        { ingredientId: 'nuoc-mam', name: 'Nước mắm', amount: '2 muỗng canh' },
        { ingredientId: 'duong', name: 'Đường', amount: '1,5 muỗng canh' },
        { ingredientId: 'tieu', name: 'Tiêu', amount: '1/2 muỗng cà phê' },
        { ingredientId: 'dau-an', name: 'Dầu ăn', amount: '1 muỗng canh' },
      ],
      steps: [
        'Rửa gà, để ráo. Ướp với nước mắm, 1/2 muỗng canh đường, nửa phần hành tỏi và tiêu trong 15 phút.',
        'Cho dầu và 1 muỗng canh đường vào nồi, đun lửa vừa đến khi đường chuyển màu cánh gián.',
        'Cho phần hành tỏi còn lại và gừng vào phi thơm, rồi cho gà vào đảo đến khi thịt săn lại.',
        'Thêm khoảng 100 ml nước, đậy nắp, kho lửa nhỏ 20–25 phút, thỉnh thoảng đảo.',
        'Mở nắp, đun thêm vài phút cho nước kho sánh lại. Nêm lại cho vừa.',
      ],
      safetyNote: 'Gà phải chín hẳn: xiên vào chỗ dày nhất, nước chảy ra trong và thịt không còn màu hồng.',
    },
  },
  {
    id: 'rau-muong-xao-toi', name: 'Rau muống xào tỏi', cuisine: 'viet', kind: 'mon-phu', emoji: '🥬',
    description: 'Rau muống xanh giòn xào lửa lớn với thật nhiều tỏi.',
    ingredients: ['rau-muong'], minutes: 10, difficulty: 1,
    recipe: {
      servings: 3,
      items: [
        { ingredientId: 'rau-muong', name: 'Rau muống', amount: '1 bó (~400 g)' },
        { ingredientId: 'toi', name: 'Tỏi', amount: '5 tép' },
        { ingredientId: 'nuoc-mam', name: 'Nước mắm', amount: '1 muỗng canh' },
        { ingredientId: 'duong', name: 'Đường', amount: '1/2 muỗng cà phê' },
        { ingredientId: 'dau-an', name: 'Dầu ăn', amount: '2 muỗng canh' },
      ],
      steps: [
        'Nhặt rau, rửa sạch, để thật ráo. Tỏi đập dập, băm.',
        'Chần rau qua nước sôi có chút muối 30 giây, vớt ra ngâm nước lạnh rồi để ráo (giúp rau xanh).',
        'Phi nửa phần tỏi với dầu trên lửa lớn, cho rau vào đảo nhanh 1–2 phút.',
        'Nêm nước mắm, đường, cho nốt phần tỏi còn lại, đảo đều rồi tắt bếp.',
      ],
    },
  },
  {
    id: 'pho-bo', name: 'Phở bò', cuisine: 'viet', kind: 'mon-chinh', emoji: '🍜',
    description: 'Nước dùng xương bò thơm quế hồi, bánh phở mềm, thịt bò tái chín.',
    ingredients: ['banh-pho', 'thit-bo', 'hanh-tay', 'gung', 'hanh-la'], minutes: 180, difficulty: 3,
  },
  {
    id: 'bun-cha', name: 'Bún chả', cuisine: 'viet', kind: 'mon-chinh', emoji: '🥢',
    description: 'Chả thịt heo nướng thơm, ăn với bún, rau sống và nước mắm chua ngọt.',
    ingredients: ['bun', 'thit-heo', 'thit-xay', 'rau-thom', 'xa-lach'], minutes: 60, difficulty: 2,
  },
  {
    id: 'banh-mi-op-la', name: 'Bánh mì ốp la', cuisine: 'viet', kind: 'mon-chinh', emoji: '🥖',
    description: 'Trứng ốp la lòng đào kẹp bánh mì giòn, chấm nước tương ớt.',
    ingredients: ['banh-mi', 'trung'], minutes: 10, difficulty: 1,
  },
  {
    id: 'dau-hu-sot-ca-chua', name: 'Đậu hũ sốt cà chua', cuisine: 'viet', kind: 'mon-chinh', emoji: '🍅',
    description: 'Đậu hũ chiên vàng rim trong sốt cà chua chua ngọt.',
    ingredients: ['dau-hu', 'ca-chua', 'hanh-la'], minutes: 25, difficulty: 1,
  },
  {
    id: 'canh-bi-dao-tom', name: 'Canh bí đao nấu tôm', cuisine: 'viet', kind: 'canh-sup', emoji: '🦐',
    description: 'Canh thanh mát từ bí đao và tôm tươi, ngọt nước.',
    ingredients: ['bi-dao', 'tom', 'hanh-la'], minutes: 25, difficulty: 1,
  },
  {
    id: 'bo-luc-lac', name: 'Bò lúc lắc', cuisine: 'viet', kind: 'mon-chinh', emoji: '🥩',
    description: 'Bò thái hạt lựu xào lửa lớn với ớt chuông, hành tây, mềm và đậm vị.',
    ingredients: ['thit-bo', 'ot-chuong', 'hanh-tay', 'bo'], minutes: 30, difficulty: 2,
  },
  {
    id: 'ca-kho-to', name: 'Cá kho tộ', cuisine: 'viet', kind: 'mon-chinh', emoji: '🐟',
    description: 'Cá kho trong nồi đất với nước màu, tiêu và hành, mặn ngọt đậm đà.',
    ingredients: ['ca-phi-le', 'hanh-la', 'ot'], minutes: 50, difficulty: 2,
  },
  {
    id: 'thit-kho-trung', name: 'Thịt kho trứng', cuisine: 'viet', kind: 'mon-chinh', emoji: '🥚',
    description: 'Thịt ba chỉ và trứng kho với nước dừa, mềm béo, nước kho trong.',
    ingredients: ['thit-heo', 'trung', 'dua-nuoc'], minutes: 90, difficulty: 2,
  },
];
