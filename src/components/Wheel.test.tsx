import { fireEvent, render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { Wheel } from './Wheel';

const show = (labels: Parameters<typeof Wheel>[0]['labels']) =>
  render(<Wheel labels={labels} rotation={0} spinning={false} onSpinEnd={() => {}} />);
const photos = (c: HTMLElement) => [...c.querySelectorAll('image')].map((x) => x.getAttribute('href'));

describe('Wheel', () => {
  it('mỗi ô bày ảnh món; món không có ảnh thì hiện tên', () => {
    const { container } = show([
      { emoji: '🍜', name: 'Phở bò', image: 'https://a.example/pho.jpg' },
      { emoji: '🍚', name: 'Cơm tấm' },
    ]);
    expect(photos(container)).toEqual(['https://a.example/pho.jpg']);
    expect(screen.getAllByTestId('wheel-slice')[1]).toHaveTextContent('Cơm tấm');
  });

  it('ảnh lỗi hoặc mất mạng → bỏ ảnh đó, còn lại tên món; ô khác giữ nguyên', () => {
    const { container } = show([
      { emoji: '🍜', name: 'Phở bò', image: 'https://a.example/pho.jpg' },
      { emoji: '🍚', name: 'Cơm tấm', image: 'https://a.example/com.jpg' },
    ]);
    fireEvent.error(container.querySelector('image')!);
    expect(photos(container)).toEqual(['https://a.example/com.jpg']);
    expect(screen.getAllByTestId('wheel-slice')[0]).toHaveTextContent('Phở bò');
  });
});
