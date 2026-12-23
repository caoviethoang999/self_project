import { useEffect, useRef, useState } from 'react';

export interface WheelLabel {
  emoji: string;
  name: string;
  image?: string;
}

interface Props {
  labels: WheelLabel[];
  rotation: number;
  spinning: boolean;
  onSpinEnd(): void;
}

export const SPIN_MS = 3500;
const R = 144;
const C = 160;
/** Mép nút Quay: ảnh chỉ cần phủ từ đây ra viền. */
const HUB = 38;
const RIM = 24;

const point = (deg: number, r: number) => {
  const a = ((deg - 90) * Math.PI) / 180;
  return [C + r * Math.cos(a), C + r * Math.sin(a)] as const;
};

/** Hình quạt từ góc a đến b. */
const wedge = (a: number, b: number, r: number) => {
  const [x1, y1] = point(a, r);
  const [x2, y2] = point(b, r);
  return `M${C},${C} L${x1},${y1} A${r},${r} 0 ${b - a > 180 ? 1 : 0} 1 ${x2},${y2} Z`;
};

const short = (s: string, max: number) => (s.length > max ? s.slice(0, max - 1) + '…' : s);

/** Ba màu xen kẽ; ô cuối không được trùng màu với ô đầu nằm cạnh nó. */
const sliceColor = (i: number, n: number) => (n > 1 && n % 3 === 1 && i === n - 1 ? 1 : i % 3);

/** Khung ảnh nhỏ nhất phủ kín một ô, khi ô đó đang nằm trên đỉnh. */
const photoBox = (n: number, w: number) => {
  if (n === 1) return { x: C - R, y: C - R, width: 2 * R, height: 2 * R };
  const half = (w / 2) * (Math.PI / 180);
  const x = R * Math.sin(half);
  return { x: C - x, y: C - R, width: 2 * x, height: R - HUB * Math.cos(half) };
};

/** Ô i chiếm [i*w, (i+1)*w) tính từ đỉnh theo chiều kim đồng hồ. Tên món nằm dưới ảnh, lộ ra khi ảnh chưa tải hoặc lỗi. */
export function Wheel({ labels, rotation, spinning, onSpinEnd }: Props) {
  const n = labels.length;
  const w = 360 / Math.max(n, 1);
  // Chữ chạy từ gần tâm ra viền: khoảng 95 đơn vị, vừa emoji và 12 ký tự cỡ 11.
  const maxChars = n === 1 ? 24 : 12;
  const [broken, setBroken] = useState<ReadonlySet<string>>(new Set());
  const root = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(true);

  // Mỗi lần đổi bộ lọc là 12 ảnh mới (~3 MB): không tải khi vòng quay đã trôi khỏi màn hình.
  useEffect(() => {
    if (!root.current || typeof IntersectionObserver === 'undefined') return;
    const io = new IntersectionObserver((es) => setVisible(es[es.length - 1].isIntersecting));
    io.observe(root.current);
    return () => io.disconnect();
  }, []);

  return (
    <div className="wheel" ref={root} role="img" aria-label={`Vòng quay có ${n} món`}>
      {/* Xoay cả lớp svg chứ không xoay <g>: máy không phải vẽ lại 12 ảnh ở từng khung hình. */}
      <svg
        viewBox="0 0 320 320"
        data-testid="wheel-rotor"
        className={spinning ? 'wheel-rotor is-spinning' : 'wheel-rotor'}
        style={{ transform: `rotate(${rotation}deg)` }}
        onTransitionEnd={(e) => {
          if (e.target === e.currentTarget) onSpinEnd();
        }}
      >
        <circle cx={C} cy={C} r={R + 15} className="wheel-rim" />
        {Array.from({ length: RIM }, (_, k) => (
          <path key={k} d={wedge((k * 360) / RIM, ((k + 1) * 360) / RIM, R + 12)} className={`rim-${k % 2}`} />
        ))}
        {n === 0 && <circle cx={C} cy={C} r={R} className="slice slice-empty" />}
        {labels.map((l, i) => {
          const mid = (i + 0.5) * w;
          const [tx, ty] = point(mid, n === 1 ? R * 0.62 : R * 0.34);
          const shape = n === 1 ? <circle cx={C} cy={C} r={R} /> : <path d={wedge(i * w, (i + 1) * w, R)} />;
          return (
            <g key={i} data-testid="wheel-slice" className={`slice slice-${sliceColor(i, n)}`}>
              {shape}
              <text
                x={tx}
                y={ty}
                transform={n === 1 ? (spinning ? undefined : `rotate(${-rotation} ${C} ${C})`) : `rotate(${mid - 90} ${tx} ${ty})`}
                textAnchor={n === 1 ? 'middle' : 'start'}
                dominantBaseline="middle"
                className="slice-label"
                fontSize={n === 1 ? 13 : 11}
              >
                <tspan>{l.emoji} </tspan>
                {short(l.name, maxChars)}
              </text>
              {l.image && visible && !broken.has(l.image) && (
                <>
                  <clipPath id={`o-${i}`}>{shape}</clipPath>
                  <g clipPath={`url(#o-${i})`}>
                    <image
                      key={l.image}
                      href={l.image}
                      {...photoBox(n, w)}
                      preserveAspectRatio="xMidYMid slice"
                      transform={`rotate(${n === 1 ? -rotation : mid} ${C} ${C})`}
                      onError={() => setBroken((b) => new Set(b).add(l.image!))}
                    />
                  </g>
                </>
              )}
              <g className="slice-edge">{shape}</g>
            </g>
          );
        })}
      </svg>
      <svg viewBox="0 0 320 320" className="wheel-top" aria-hidden="true">
        <path d={`M${C - 15},-5 L${C + 15},-5 L${C},27 Z`} className="wheel-pointer" />
      </svg>
    </div>
  );
}
