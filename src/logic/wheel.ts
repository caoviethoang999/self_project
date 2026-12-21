export const MAX_SLICES = 12;

/** Trả về số trong [0, 1). */
export type Rng = () => number;

const randInt = (n: number, rng: Rng) => Math.min(n - 1, Math.floor(rng() * n));

/** Lấy ngẫu nhiên tối đa `max` phần tử khác nhau (Fisher–Yates một phần). */
export function pickWheelSet<T>(items: T[], rng: Rng, max: number = MAX_SLICES): T[] {
  const a = items.slice();
  const k = Math.min(max, a.length);
  for (let i = 0; i < k; i++) {
    const j = i + randInt(a.length - i, rng);
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a.slice(0, k);
}

const FULL_TURNS = 5;
const JITTER = 0.4;

/**
 * Ô `i` chiếm góc [i*w, (i+1)*w) tính từ đỉnh theo chiều kim đồng hồ, kim ở đỉnh.
 * Trả về ô trúng và góc xoay tuyệt đối mới (độ) sao cho ô đó dừng dưới kim.
 */
export function spin(sliceCount: number, currentRotation: number, rng: Rng): { index: number; rotation: number } {
  const w = 360 / sliceCount;
  const index = randInt(sliceCount, rng);
  const angle = (index + 0.5) * w + (rng() * 2 - 1) * JITTER * w;
  const target = (360 - angle + 360) % 360;
  const current = ((currentRotation % 360) + 360) % 360;
  const delta = (target - current + 360) % 360;
  return { index, rotation: currentRotation + FULL_TURNS * 360 + delta };
}
