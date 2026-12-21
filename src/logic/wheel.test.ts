import { describe, expect, it } from 'vitest';
import { MAX_SLICES, pickWheelSet, spin } from './wheel';

const seq = (values: number[]) => {
  let i = 0;
  return () => values[i++ % values.length];
};

/** Ô nằm dưới kim (ở đỉnh) khi vòng quay đã xoay `rotation` độ theo chiều kim đồng hồ. */
const sliceUnderPointer = (rotation: number, n: number) => {
  const normalized = (((360 - (rotation % 360)) % 360) + 360) % 360;
  return Math.floor(normalized / (360 / n));
};

describe('pickWheelSet', () => {
  it('30 phần tử → 12 phần tử khác nhau, đều thuộc đầu vào', () => {
    const items = Array.from({ length: 30 }, (_, i) => i);
    const r = pickWheelSet(items, Math.random);
    expect(MAX_SLICES).toBe(12);
    expect(r).toHaveLength(12);
    expect(new Set(r).size).toBe(12);
    expect(r.every((x) => items.includes(x))).toBe(true);
  });

  it('5 phần tử → đủ 5; 0 phần tử → rỗng', () => {
    expect(pickWheelSet([1, 2, 3, 4, 5], Math.random).sort()).toEqual([1, 2, 3, 4, 5]);
    expect(pickWheelSet([], Math.random)).toEqual([]);
  });

  it('không làm thay đổi mảng đầu vào', () => {
    const items = [1, 2, 3, 4];
    pickWheelSet(items, Math.random);
    expect(items).toEqual([1, 2, 3, 4]);
  });
});

describe('spin', () => {
  it('index hợp lệ và quay ít nhất 5 vòng', () => {
    for (const n of [1, 2, 7, 12]) {
      const r = spin(n, 100, Math.random);
      expect(r.index).toBeGreaterThanOrEqual(0);
      expect(r.index).toBeLessThan(n);
      expect(r.rotation - 100).toBeGreaterThanOrEqual(5 * 360);
    }
  });

  it('ô dưới kim sau khi quay đúng là index', () => {
    for (const n of [1, 2, 7, 12]) {
      let rotation = 37;
      for (let k = 0; k < 50; k++) {
        const r = spin(n, rotation, seq([k / 50, ((k * 7) % 50) / 50]));
        expect(sliceUnderPointer(r.rotation, n)).toBe(r.index);
        rotation = r.rotation;
      }
    }
  });

  it('1 ô → luôn index 0', () => {
    expect(spin(1, 0, () => 0.99).index).toBe(0);
  });

  it('phân bố đều giữa các ô', () => {
    const counts = new Array(12).fill(0);
    for (let k = 0; k < 12000; k++) counts[spin(12, 0, Math.random).index]++;
    for (const c of counts) {
      expect(c).toBeGreaterThan(800);
      expect(c).toBeLessThan(1200);
    }
  });
});
