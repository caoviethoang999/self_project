import { useState } from 'react';
import { COUNTRIES, MAINS, type Region } from '../data/categories';
import type { Filters, KindFilter } from '../logic/filter';
import { Segmented } from './Segmented';

interface Props {
  value: Filters;
  onChange(f: Filters): void;
}

/** Các nước nhiều món nhất, luôn hiện sẵn. */
const TOP = new Set(['viet', 'trung', 'nhat', 'han', 'thai', 'an-do', 'y', 'phap', 'my']);
const REGIONS = [...new Set(COUNTRIES.map((c) => c.region))] as Region[];

const toggle = <T,>(list: T[], id: T): T[] => (list.includes(id) ? list.filter((x) => x !== id) : [...list, id]);

export function CategoryPicker({ value, onChange }: Props) {
  const [showAll, setShowAll] = useState(false);
  const active = value.kind !== 'all' || value.mains.length > 0 || value.countries.length > 0;

  const country = (c: (typeof COUNTRIES)[number]) => (
    <button
      key={c.id}
      type="button"
      className="chip"
      aria-pressed={value.countries.includes(c.id)}
      onClick={() => onChange({ ...value, countries: toggle(value.countries, c.id) })}
    >
      {c.name}
    </button>
  );

  return (
    <section className="panel filters category" aria-labelledby="category-title">
      <div className="panel-head">
        <h2 id="category-title">Quay theo loại</h2>
        {active && (
          <button type="button" className="link-btn" onClick={() => onChange({ ...value, kind: 'all', mains: [], countries: [] })}>
            Bỏ chọn
          </button>
        )}
      </div>

      <Segmented<KindFilter>
        label="Loại món"
        options={[['all', 'Tất cả'], ['food', 'Món ăn'], ['savory', 'Món mặn'], ['sweet', 'Món ngọt'], ['drink', 'Đồ uống']]}
        value={value.kind}
        onPick={(kind) => onChange({ ...value, kind })}
      />

      <div className="seg-row" role="group" aria-labelledby="mains-label">
        <span className="seg-label" id="mains-label">Nguyên liệu chính</span>
        <div className="chips">
          {MAINS.map((m) => (
            <button
              key={m.id}
              type="button"
              className="chip"
              aria-pressed={value.mains.includes(m.id)}
              onClick={() => onChange({ ...value, mains: toggle(value.mains, m.id) })}
            >
              {m.name}
            </button>
          ))}
        </div>
      </div>

      <div className="seg-row" role="group" aria-labelledby="country-label">
        <span className="seg-label" id="country-label">Quốc gia</span>
        {showAll ? (
          REGIONS.map((r) => (
            <div key={r} className="group">
              <h3>{r}</h3>
              <div className="chips">{COUNTRIES.filter((c) => c.region === r).map(country)}</div>
            </div>
          ))
        ) : (
          <div className="chips">{COUNTRIES.filter((c) => TOP.has(c.id) || value.countries.includes(c.id)).map(country)}</div>
        )}
        <button type="button" className="link-btn more" aria-expanded={showAll} onClick={() => setShowAll((s) => !s)}>
          {showAll ? 'Thu gọn' : 'Thêm quốc gia'}
        </button>
      </div>
    </section>
  );
}
