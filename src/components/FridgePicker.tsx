import { useMemo, useState } from 'react';
import { GROUP_LABEL, type Ingredient, type IngredientGroup } from '../data/types';
import { searchIngredients } from '../logic/search';

interface Props {
  ingredients: Ingredient[];
  selected: string[];
  /** Đồ vừa xoá hết, để hoàn tác; rỗng nếu không có gì. */
  cleared: string[];
  onChange(ids: string[]): void;
}

export function FridgePicker({ ingredients, selected, cleared, onChange }: Props) {
  const [query, setQuery] = useState('');
  const pickable = useMemo(() => ingredients.filter((x) => !x.staple), [ingredients]);
  const byId = useMemo(() => new Map(pickable.map((x) => [x.id, x])), [pickable]);
  const chosen = new Set(selected);
  const results = searchIngredients(pickable, query);

  const toggle = (id: string) => onChange(chosen.has(id) ? selected.filter((x) => x !== id) : [...selected, id]);

  const groups = new Map<IngredientGroup, Ingredient[]>();
  for (const x of results) groups.set(x.group, [...(groups.get(x.group) ?? []), x]);

  const chip = (x: Ingredient) => (
    <button key={x.id} type="button" className="chip" aria-pressed={chosen.has(x.id)} onClick={() => toggle(x.id)}>
      {x.name}
    </button>
  );

  return (
    <section className="panel fridge" aria-labelledby="fridge-title">
      <div className="panel-head">
        <h2 id="fridge-title">Tủ lạnh nhà bạn</h2>
        {selected.length > 0 && (
          <button type="button" className="link-btn" onClick={() => onChange([])}>
            Xoá hết
          </button>
        )}
      </div>
      <p className="hint">Chọn đồ đang có. Muối, đường, nước mắm, dầu ăn, tỏi, hành tím, bột nở coi như nhà nào cũng có. Chọn “Thịt gà” là tính cả ức, đùi, cánh.</p>

      <div className="chips selected" data-testid="fridge-selected">
        {selected.length === 0 && cleared.length > 0 ? (
          <span className="undo" role="status">
            Đã bỏ {cleared.length} thứ khỏi tủ lạnh.
            <button type="button" className="link-btn" onClick={() => onChange(cleared)}>
              Hoàn tác
            </button>
          </span>
        ) : selected.length === 0 ? (
          <span className="hint">Chưa chọn gì: vòng quay lấy từ mọi món.</span>
        ) : (
          selected.filter((id) => byId.has(id)).map((id) => chip(byId.get(id)!))
        )}
      </div>

      <label className="search">
        <span className="visually-hidden">Tìm nguyên liệu</span>
        <input
          type="search"
          placeholder="Tìm: gà, trứng, cà chua…"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          aria-label="Tìm nguyên liệu"
        />
      </label>

      <div className="fridge-results" data-testid="fridge-results">
        {results.length === 0 && <p className="hint">Không có nguyên liệu nào tên như vậy.</p>}
        {[...groups].map(([group, list]) => (
          <div key={group} className="group">
            <h3>{GROUP_LABEL[group]}</h3>
            <div className="chips">{list.map(chip)}</div>
          </div>
        ))}
      </div>
    </section>
  );
}
