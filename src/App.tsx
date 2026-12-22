import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import './App.css';
import { DISHES, DISH_BY_ID } from './data/dishes';
import { INGREDIENTS, INGREDIENT_BY_ID } from './data/ingredients';
import { filterDishes, matchDish, type Filters as FiltersValue, type Match } from './logic/filter';
import { addHistory, loadState, safeStorage, saveState, type HistoryEntry } from './logic/storage';
import { pickWheelSet, spin } from './logic/wheel';
import { CategoryPicker } from './components/CategoryPicker';
import { EmptyState } from './components/EmptyState';
import { Filters } from './components/Filters';
import { FridgePicker } from './components/FridgePicker';
import { History } from './components/History';
import { JumpToSpin } from './components/JumpToSpin';
import { ResultCard } from './components/ResultCard';
import { SPIN_MS, Wheel } from './components/Wheel';

const INGREDIENT_IDS = new Set(INGREDIENTS.map((x) => x.id));
const DISH_IDS = new Set(DISHES.map((d) => d.id));

const prefersReducedMotion = () =>
  typeof window.matchMedia === 'function' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

export default function App() {
  const [storage] = useState(safeStorage);
  const [initial] = useState(() => loadState(storage, INGREDIENT_IDS, DISH_IDS));
  const [filters, setFilters] = useState<FiltersValue>(initial.filters);
  const [history, setHistory] = useState<HistoryEntry[]>(initial.history);
  const [shuffle, setShuffle] = useState(0);
  const [rotation, setRotation] = useState(0);
  const [spinning, setSpinning] = useState(false);
  const [result, setResult] = useState<Match | null>(null);
  /** Bộ món đang quay: giữ cố định đến khi dừng, kể cả khi bộ lọc đổi giữa chừng. */
  const [frozenSet, setFrozenSet] = useState<Match[] | null>(null);
  /** Đồ vừa bị xoá hết khỏi tủ lạnh, giữ lại để hoàn tác. */
  const [clearedFridge, setClearedFridge] = useState<string[]>([]);
  const spinBtnRef = useRef<HTMLButtonElement>(null);

  const stageRef = useRef<HTMLDivElement>(null);
  const pending = useRef<Match | null>(null);
  const fallback = useRef<number | undefined>(undefined);
  const resultRef = useRef<HTMLDivElement>(null);

  useEffect(() => saveState(storage, { filters, history }), [storage, filters, history]);
  useEffect(() => () => window.clearTimeout(fallback.current), []);

  useEffect(() => {
    if (!result) return;
    resultRef.current?.querySelector<HTMLElement>('#result-title')?.focus({ preventScroll: true });
    resultRef.current?.scrollIntoView?.({ behavior: prefersReducedMotion() ? 'auto' : 'smooth', block: 'start' });
  }, [result]);

  const matches = useMemo(() => filterDishes(DISHES, INGREDIENT_BY_ID, filters), [filters]);
  // eslint-disable-next-line react-hooks/exhaustive-deps
  const freshSet = useMemo(() => pickWheelSet(matches, Math.random), [matches, shuffle]);
  const wheelSet = frozenSet ?? freshSet;

  const finishSpin = useCallback(() => {
    window.clearTimeout(fallback.current);
    const m = pending.current;
    if (!m) return;
    pending.current = null;
    setSpinning(false);
    setFrozenSet(null);
    setResult(m);
    setHistory((h) => addHistory(h, m.dish.id, Date.now()));
  }, []);

  const changeFilters = (next: FiltersValue) => {
    setClearedFridge(next.fridge.length === 0 && filters.fridge.length > 1 ? filters.fridge : next.fridge.length > 0 ? [] : clearedFridge);
    setFilters(next);
  };

  const openFromHistory = (id: string) => {
    const dish = DISH_BY_ID.get(id);
    if (dish && !pending.current) setResult(matchDish(dish, INGREDIENT_BY_ID, filters.fridge));
  };

  const startSpin = () => {
    if (pending.current || wheelSet.length === 0) return;
    const r = spin(wheelSet.length, rotation, Math.random);
    pending.current = wheelSet[r.index];
    setFrozenSet(wheelSet);
    spinBtnRef.current?.focus();
    setResult(null);
    setSpinning(true);
    setRotation(r.rotation);
    fallback.current = window.setTimeout(finishSpin, prefersReducedMotion() ? 50 : SPIN_MS + 500);
  };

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
        <div className="stage" ref={stageRef}>
          <div className="plate">
            <Wheel
              labels={wheelSet.map((m) => ({ emoji: m.dish.emoji, name: m.dish.name }))}
              rotation={rotation}
              spinning={spinning}
              onSpinEnd={finishSpin}
            />
            <button
              ref={spinBtnRef}
              type="button"
              className="spin-btn"
              onClick={startSpin}
              disabled={wheelSet.length === 0}
              aria-disabled={spinning || undefined}
            >
              Quay
            </button>
          </div>

          {matches.length === 0 ? (
            <EmptyState filters={filters} onRelax={changeFilters} />
          ) : (
            matches.length > wheelSet.length && (
              <button type="button" className="link-btn reshuffle" onClick={() => setShuffle((s) => s + 1)} disabled={spinning}>
                Đổi bộ món khác
              </button>
            )
          )}

          {wheelSet.length > 0 && (
            <details className="on-wheel">
              <summary>Xem tên đầy đủ {wheelSet.length} món trên vòng quay</summary>
              <ul aria-label="Món trên vòng quay">
                {wheelSet.map((m) => (
                  <li key={m.dish.id}>{m.dish.name}</li>
                ))}
              </ul>
            </details>
          )}

          <p className="visually-hidden" aria-live="polite" data-testid="result-announcer">
            {result ? `Kết quả: ${result.dish.name}` : spinning ? 'Đang quay…' : ''}
          </p>

          <div ref={resultRef} className="result-anchor">
            {result && <ResultCard match={result} byId={INGREDIENT_BY_ID} onRespin={startSpin} />}
          </div>
        </div>

        <aside className="controls">
          <CategoryPicker value={filters} onChange={changeFilters} />
          <FridgePicker
            ingredients={INGREDIENTS}
            selected={filters.fridge}
            cleared={clearedFridge}
            onChange={(fridge) => changeFilters({ ...filters, fridge })}
          />
          <Filters value={filters} onChange={changeFilters} />
          <History entries={history} dishes={DISH_BY_ID} disabled={spinning} onOpen={openFromHistory} />
          <JumpToSpin count={matches.length} spinning={spinning} watch={stageRef} onSpin={startSpin} />
        </aside>
      </main>
    </div>
  );
}
