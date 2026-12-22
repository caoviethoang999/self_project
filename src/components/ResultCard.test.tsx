import { fireEvent, render, screen, within } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { INGREDIENT_BY_ID } from '../data/ingredients';
import type { Dish } from '../data/types';
import { ResultCard } from './ResultCard';

const BASE: Dish = {
  id: 'ga-kho-gung', name: 'Gà kho gừng', cuisine: 'viet', kind: 'mon-chinh', emoji: '🍗',
  description: 'Gà kho với gừng.', ingredients: ['thit-ga', 'gung'], minutes: 45, difficulty: 2,
  recipe: {
    servings: 3,
    items: [{ ingredientId: 'thit-ga', name: 'Ức gà', amount: '400 g' }],
    steps: ['Kho đến khi gà chín.'],
    source: { name: 'Điện Máy Xanh', url: 'https://www.dienmayxanh.com/vao-bep/ga-kho-gung' },
    alternatives: [
      { name: 'Cooky', url: 'https://www.cooky.vn/ga-kho-gung' },
      { name: 'VnExpress', url: 'https://vnexpress.net/ga-kho-gung' },
    ],
  },
  image: { url: 'https://cdn.example.com/ga.jpg', credit: 'Điện Máy Xanh', pageUrl: 'https://www.dienmayxanh.com/vao-bep/ga-kho-gung' },
};

const show = (dish: Dish) =>
  render(<ResultCard match={{ dish, have: [], missing: dish.ingredients }} byId={INGREDIENT_BY_ID} onRespin={() => {}} />);

describe('ResultCard', () => {
  it('có ảnh: tải lười, có chú thích nguồn ảnh dẫn về bài gốc', () => {
    show(BASE);
    const img = screen.getByRole('img', { name: 'Gà kho gừng' });
    expect(img).toHaveAttribute('src', 'https://cdn.example.com/ga.jpg');
    expect(img).toHaveAttribute('loading', 'lazy');
    expect(img).toHaveAttribute('decoding', 'async');
    expect(screen.getByRole('link', { name: 'Ảnh: Điện Máy Xanh' })).toHaveAttribute('href', BASE.image!.pageUrl);
  });

  it('ảnh lỗi → thay bằng khối emoji', () => {
    show(BASE);
    fireEvent.error(screen.getByRole('img', { name: 'Gà kho gừng' }));
    expect(screen.queryByRole('img', { name: 'Gà kho gừng' })).toBeNull();
    expect(screen.getByTestId('dish-fallback')).toHaveTextContent('🍗');
  });

  it('không có ảnh → khối emoji', () => {
    show({ ...BASE, image: undefined });
    expect(screen.getByTestId('dish-fallback')).toBeInTheDocument();
  });

  it('nguồn chính: "Theo: <tên>", mở tab mới an toàn', () => {
    show(BASE);
    const link = screen.getByRole('link', { name: 'Theo: Điện Máy Xanh' });
    expect(link).toHaveAttribute('href', BASE.recipe!.source!.url);
    expect(link).toHaveAttribute('target', '_blank');
    expect(link).toHaveAttribute('rel', 'noopener noreferrer');
  });

  it('liệt kê các nguồn tham khảo thêm', () => {
    show(BASE);
    const refs = screen.getByRole('list', { name: 'Tham khảo thêm' });
    expect(within(refs).getByRole('link', { name: 'Cooky' })).toHaveAttribute('href', 'https://www.cooky.vn/ga-kho-gung');
    expect(within(refs).getByRole('link', { name: 'VnExpress' })).toHaveAttribute('rel', 'noopener noreferrer');
  });

  it('không dùng tủ lạnh → không lặp lại nguyên liệu chính phía trên công thức', () => {
    show(BASE);
    expect(screen.queryByRole('list', { name: 'Nguyên liệu chính' })).toBeNull();
  });
});
