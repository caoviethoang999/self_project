import { useEffect, useState, type RefObject } from 'react';

interface Props {
  count: number;
  spinning: boolean;
  /** Khu vòng quay và công thức: còn thấy nó thì không cần thanh này. */
  watch: RefObject<HTMLElement>;
  onSpin(): void;
}

/** Trên điện thoại: chọn đồ xong quay được ngay, không phải cuộn ngược lên vòng quay. */
export function JumpToSpin({ count, spinning, watch, onSpin }: Props) {
  const [stageVisible, setStageVisible] = useState(true);

  useEffect(() => {
    if (!watch.current || typeof IntersectionObserver === 'undefined') return;
    const io = new IntersectionObserver((es) => setStageVisible(es[es.length - 1].isIntersecting));
    io.observe(watch.current);
    return () => io.disconnect();
  }, [watch]);

  if (stageVisible || spinning) return null;
  return (
    <div className="jump">
      {count > 0 ? (
        <button type="button" className="btn-primary" onClick={onSpin}>
          Quay trong {count} món
        </button>
      ) : (
        <button type="button" className="btn-secondary" onClick={() => watch.current?.scrollIntoView({ block: 'end' })}>
          Chưa có món nào hợp, xem cách nới bớt
        </button>
      )}
    </div>
  );
}
