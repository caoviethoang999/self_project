export interface WheelLabel {
  emoji: string;
  name: string;
}

interface Props {
  labels: WheelLabel[];
  rotation: number;
  spinning: boolean;
  onSpinEnd(): void;
}

export const SPIN_MS = 3500;
const R = 150;
const C = 160;

const point = (deg: number, r: number) => {
  const a = ((deg - 90) * Math.PI) / 180;
  return [C + r * Math.cos(a), C + r * Math.sin(a)] as const;
};

const short = (s: string, max: number) => (s.length > max ? s.slice(0, max - 1) + '…' : s);

/** Ba màu xen kẽ; ô cuối không được trùng màu với ô đầu nằm cạnh nó. */
const sliceColor = (i: number, n: number) => (n > 1 && n % 3 === 1 && i === n - 1 ? 1 : i % 3);

/** Đĩa men lam: ô i chiếm [i*w, (i+1)*w) tính từ đỉnh theo chiều kim đồng hồ. */
export function Wheel({ labels, rotation, spinning, onSpinEnd }: Props) {
  const n = labels.length;
  const w = 360 / Math.max(n, 1);
  // Chữ chạy từ gần tâm ra viền: khoảng 95 đơn vị, vừa emoji và 12 ký tự cỡ 11.
  const maxChars = n === 1 ? 24 : 12;

  return (
    <svg className="wheel" viewBox="0 0 320 320" role="img" aria-label={`Vòng quay có ${n} món`}>
      <circle cx={C} cy={C} r={R + 8} className="wheel-rim" />
      <circle cx={C} cy={C} r={R + 8} className="wheel-rim-dots" />
      <g
        data-testid="wheel-rotor"
        className={spinning ? 'wheel-rotor is-spinning' : 'wheel-rotor'}
        style={{ transform: `rotate(${rotation}deg)` }}
        onTransitionEnd={(e) => {
          if (e.target === e.currentTarget) onSpinEnd();
        }}
      >
        {n === 0 && <circle cx={C} cy={C} r={R} className="slice slice-empty" />}
        {labels.map((l, i) => {
          const mid = (i + 0.5) * w;
          const [tx, ty] = point(mid, n === 1 ? R * 0.62 : R * 0.34);
          const shape =
            n === 1 ? (
              <circle cx={C} cy={C} r={R} />
            ) : (
              (() => {
                const [x1, y1] = point(i * w, R);
                const [x2, y2] = point((i + 1) * w, R);
                return <path d={`M${C},${C} L${x1},${y1} A${R},${R} 0 ${w > 180 ? 1 : 0} 1 ${x2},${y2} Z`} />;
              })()
            );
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
            </g>
          );
        })}
      </g>
      <path d={`M${C - 11},2 L${C + 11},2 L${C},30 Z`} className="wheel-pointer" />
    </svg>
  );
}
