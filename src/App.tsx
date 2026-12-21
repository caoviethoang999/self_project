import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import './App.css';
import { DISHES, DISH_BY_ID } from './data/dishes';
import { INGREDIENTS, INGREDIENT_BY_ID } from './data/ingredients';
import { filterDishes, type Filters as FiltersValue, type Match } from './logic/filter';
import { addHistory, loadState, saveState, type HistoryEntry } from './logic/storage';
import { pickWheelSet, spin } from './logic/wheel';
import { EmptyState } from './components/EmptyState';
import { Filters } from './components/Filters';
import { FridgePicker } from './components/FridgePicker';
import { History } from './components/History';
import { ResultCard } from './components/ResultCard';
import { SPIN_MS, Wheel } from './components/Wheel';

const INGREDIENT_IDS = new Set(INGREDIENTS.map((x) => x.id));
const DISH_IDS = new Set(DISHES.map((d) => d.id));

const prefersReducedMotion = () =>
  typeof window.matchMedia === 'function' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

export default function App() {
  const [initial] = useState(() => loadState(localStorage, INGREDIENT_IDS, DISH_IDS));
  const [filters, setFilters] = useState<FiltersValue>(initial.filters);
  const [history, setHistory] = useState<HistoryEntry[]>(initial.history);
  const [shuffle, setShuffle] = useState(0);
  const [rotation, setRotation] = useState(0);
  const [spinning, setSpinning] = useState(false);
  const [result, setResult] = useState<Match | null>(null);

  const pending = useRef<Match | null>(null);
  const fallback = useRef<number | undefined>(undefined);
  const resultRef = useRef<HTMLDivElement>(null);

  useEffect(() => saveState(localStorage, { filters, history }), [filters, history]);
  useEffect(() => () => window.clearTimeout(fallback.current), []);

  const matches = useMemo(() => filterDishes(DISHES, INGREDIENT_BY_ID, filters), [filters]);
  // eslint-disable-next-line react-hooks/exhaustive-deps
  const wheelSet = useMemo(() => pickWheelSet(matches, Math.random), [matches, shuffle]);

  const finishSpin = useCallback(() => {
    window.clearTimeout(fallback.current);
    const m = pending.current;
    if (!m) return;
    pending.current = null;
    setSpinning(false);
    setResult(m);
    setHistory((h) => addHistory(h, m.dish.id, Date.now()));
    requestAnimationFrame(() => resultRef.current?.scrollIntoView?.({ behavior: 'smooth', block: 'start' }));
  }, []);

  const startSpin = () => {
    if (pending.current || wheelSet.length === 0) return;
    const r = spin(wheelSet.length, rotation, Math.random);
    pending.current = wheelSet[r.index];
    setResult(null);
    setSpinning(true);
    setRotation(r.rotation);
    fallback.current = window.setTimeout(finishSpin, prefersReducedMotion() ? 50 : SPIN_MS + 500);
  };

  const canSpin = wheelSet.length > 0 && !spinning;

  return (
    <div className="app">
      <header className="masthead">
        <h1>Hôm nay nấu gì?</h1>
        <p>
          {filters.fridge.length > 0 ? `${matches.length} món hợp với tủ lạnh của bạn` : `${matches.length} món để chọn`}
          {matches.length > wheelSet.length && `, vòng quay đang bày ${wheelSet.length}`}
        </p>
      </header>

      <main className="layout">
        <div className="stage">
          <div className="plate">
            <Wheel
              labels={wheelSet.map((m) => ({ emoji: m.dish.emoji, name: m.dish.name }))}
              rotation={rotation}
              spinning={spinning}
              onSpinEnd={finishSpin}
            />
            <button type="button" className="spin-btn" onClick={startSpin} disabled={!canSpin}>
              Quay
            </button>
          </div>

          {matches.length === 0 ? (
            <EmptyState filters={filters} onRelax={setFilters} />
          ) : (
            matches.length > wheelSet.length && (
              <button type="button" className="link-btn reshuffle" onClick={() => setShuffle((s) => s + 1)} disabled={spinning}>
                Đổi bộ món khác
              </button>
            )
          )}

          <div ref={resultRef} className="result-anchor">
            {result && <ResultCard match={result} byId={INGREDIENT_BY_ID} onRespin={startSpin} />}
          </div>
        </div>

        <aside className="controls">
          <FridgePicker ingredients={INGREDIENTS} selected={filters.fridge} onChange={(fridge) => setFilters((f) => ({ ...f, fridge }))} />
          <Filters value={filters} onChange={setFilters} />
          <History entries={history} dishes={DISH_BY_ID} />
        </aside>
      </main>
    </div>
  );
}
