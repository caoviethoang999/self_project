import type { Filters as F, MaxMinutes, MaxMissing } from '../logic/filter';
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
      <Segmented<MaxMissing>
        label="Đi chợ thêm"
        options={[[0, 'Không thiếu gì'], [1, 'Tối đa 1 món'], [2, 'Tối đa 2 món']]}
        value={value.maxMissing}
        onPick={(maxMissing) => onChange({ ...value, maxMissing })}
      />
    </section>
  );
}
