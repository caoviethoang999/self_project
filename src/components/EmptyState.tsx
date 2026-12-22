import type { Filters } from '../logic/filter';

interface Props {
  filters: Filters;
  onRelax(f: Filters): void;
}

export function EmptyState({ filters, onRelax }: Props) {
  const options: [string, Filters][] = [];
  if (filters.fridge.length > 0 && filters.maxMissing < 2) options.push(['Cho phép thiếu 2 nguyên liệu', { ...filters, maxMissing: 2 }]);
  if (filters.maxMinutes !== null) options.push(['Bỏ giới hạn thời gian', { ...filters, maxMinutes: null }]);
  if (filters.difficulty !== null) options.push(['Bỏ giới hạn độ khó', { ...filters, difficulty: null }]);
  if (filters.mains.length > 0) options.push(['Bỏ chọn nguyên liệu chính', { ...filters, mains: [] }]);
  if (filters.countries.length > 0) options.push(['Bỏ chọn quốc gia', { ...filters, countries: [] }]);
  if (filters.kind !== 'all') options.push(['Xem cả món ăn và đồ uống', { ...filters, kind: 'all' }]);
  if (filters.fridge.length > 0) options.push(['Bỏ chọn tủ lạnh', { ...filters, fridge: [] }]);

  return (
    <div className="empty" role="status">
      <p>Chưa có món nào hợp với các lựa chọn này. Thử nới bớt một điều kiện:</p>
      <div className="empty-actions">
        {options.map(([label, next]) => (
          <button key={label} type="button" className="btn-secondary" onClick={() => onRelax(next)}>
            {label}
          </button>
        ))}
      </div>
    </div>
  );
}
