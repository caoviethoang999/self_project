import type { DifficultyFilter, Filters as F, MaxMinutes, MaxMissing } from '../logic/filter';
import { Segmented } from './Segmented';

interface Props {
  value: F;
  onChange(f: F): void;
}

export function Filters({ value, onChange }: Props) {
  return (
    <section className="panel filters" aria-label="Bộ lọc">
      <Segmented<MaxMinutes>
        label="Thời gian"
        options={[[15, '15 phút'], [30, '30 phút'], [60, '1 giờ'], [null, 'Bao lâu cũng được']]}
        value={value.maxMinutes}
        onPick={(maxMinutes) => onChange({ ...value, maxMinutes })}
      />
      <Segmented<DifficultyFilter>
        label="Độ khó"
        options={[[1, 'Dễ'], [2, 'Vừa'], [3, 'Khó'], [null, 'Mức nào cũng được']]}
        value={value.difficulty}
        onPick={(difficulty) => onChange({ ...value, difficulty })}
      />
      <Segmented<MaxMissing>
        label="Đi chợ thêm"
        options={[[0, 'Không thiếu gì'], [1, 'Tối đa 1 thứ'], [2, 'Tối đa 2 thứ']]}
        value={value.maxMissing}
        onPick={(maxMissing) => onChange({ ...value, maxMissing })}
      />
      {value.fridge.length === 0 && <p className="hint">Chỉ tính khi bạn đã chọn đồ trong tủ lạnh.</p>}
    </section>
  );
}
