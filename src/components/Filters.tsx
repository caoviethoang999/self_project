import type { Filters as F, KindFilter, MaxMinutes, MaxMissing } from '../logic/filter';

interface Props {
  value: F;
  onChange(f: F): void;
}

function Segmented<T>({ label, options, value, onPick }: { label: string; options: [T, string][]; value: T; onPick(v: T): void }) {
  return (
    <div className="seg-row">
      <span className="seg-label" id={`seg-${label}`}>
        {label}
      </span>
      <div className="segmented" role="group" aria-labelledby={`seg-${label}`}>
        {options.map(([v, text]) => (
          <button key={text} type="button" aria-pressed={v === value} onClick={() => onPick(v)}>
            {text}
          </button>
        ))}
      </div>
    </div>
  );
}

export function Filters({ value, onChange }: Props) {
  return (
    <section className="panel filters" aria-label="Bộ lọc">
      <Segmented<KindFilter>
        label="Muốn làm"
        options={[['all', 'Tất cả'], ['food', 'Món ăn'], ['drink', 'Đồ uống']]}
        value={value.kind}
        onPick={(kind) => onChange({ ...value, kind })}
      />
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
