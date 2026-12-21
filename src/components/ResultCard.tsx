import { useState } from 'react';
import { CUISINE_LABEL, type Ingredient } from '../data/types';
import type { Match } from '../logic/filter';

interface Props {
  match: Match;
  byId: Map<string, Ingredient>;
  onRespin(): void;
}

const DIFFICULTY = { 1: 'Dễ', 2: 'Vừa', 3: 'Khó' } as const;

export function ResultCard({ match, byId, onRespin }: Props) {
  const { dish, have, missing } = match;
  const name = (id: string) => byId.get(id)?.name ?? id;
  const usedFridge = have.length > 0;
  const q = encodeURIComponent(`cách làm ${dish.name}`);
  const [brokenImage, setBrokenImage] = useState<string | null>(null);
  const showImage = dish.image && brokenImage !== dish.id;
  const ext = { target: '_blank', rel: 'noopener noreferrer' } as const;

  return (
    <section className="result" aria-label="Kết quả">
      <figure className="result-media">
        {showImage ? (
          <img
            src={dish.image!.url}
            alt={dish.name}
            loading="lazy"
            decoding="async"
            referrerPolicy="no-referrer"
            onError={() => setBrokenImage(dish.id)}
          />
        ) : (
          <div className="dish-fallback" data-testid="dish-fallback" aria-hidden="true">
            {dish.emoji}
          </div>
        )}
        {showImage && (
          <figcaption>
            <a href={dish.image!.pageUrl} {...ext}>
              Ảnh: {dish.image!.credit}
            </a>
          </figcaption>
        )}
      </figure>

      <div className="result-head">
        <div>
          <h2 id="result-title" tabIndex={-1}>{dish.name}</h2>
          <p className="facts">
            <span>{CUISINE_LABEL[dish.cuisine]}</span>
            <span>{dish.minutes} phút</span>
            <span>{DIFFICULTY[dish.difficulty]}</span>
          </p>
        </div>
      </div>

      <p className="result-desc">{dish.description}</p>

      {usedFridge && missing.length > 0 && <p className="shopping">Cần mua thêm: {missing.map(name).join(', ')}</p>}
      {usedFridge && missing.length === 0 && <p className="shopping ok">Đủ nguyên liệu, nấu được ngay.</p>}

      <ul className="ing-list" aria-label="Nguyên liệu chính">
        {dish.ingredients
          .filter((id) => !byId.get(id)?.staple)
          .map((id) => (
            <li key={id} className={!usedFridge ? '' : have.includes(id) ? 'have' : 'missing'}>
              {usedFridge && <span className="visually-hidden">{have.includes(id) ? 'Có: ' : 'Thiếu: '}</span>}
              {name(id)}
            </li>
          ))}
      </ul>

      {dish.recipe ? (
        <div className="recipe">
          <h3>Công thức cho {dish.recipe.servings} người</h3>
          <ul className="recipe-items">
            {dish.recipe.items.map((it) => (
              <li key={it.name}>
                <span>{it.name}</span>
                <span className="amount">{it.amount}</span>
              </li>
            ))}
          </ul>
          <ol className="steps">
            {dish.recipe.steps.map((s) => (
              <li key={s}>{s}</li>
            ))}
          </ol>
          {dish.recipe.safetyNote && <p className="safety">{dish.recipe.safetyNote}</p>}
          {dish.recipe.source && (
            <p className="source">
              <a href={dish.recipe.source.url} {...ext}>
                Theo: {dish.recipe.source.name}
              </a>
            </p>
          )}
          {dish.recipe.alternatives && dish.recipe.alternatives.length > 0 && (
            <div className="refs">
              <h4 id="refs-title">Tham khảo thêm</h4>
              <ul aria-labelledby="refs-title">
                {dish.recipe.alternatives.map((a) => (
                  <li key={a.url}>
                    <a href={a.url} {...ext}>
                      {a.name}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      ) : (
        <p className="hint">Món này chưa có công thức trong app. Tìm cách làm:</p>
      )}

      <div className="result-actions">
        <a className="btn-secondary" href={`https://www.youtube.com/results?search_query=${q}`} target="_blank" rel="noopener noreferrer">
          Xem cách làm trên YouTube
        </a>
        {!dish.recipe?.source && (
          <a className="btn-secondary" href={`https://www.google.com/search?q=${q}`} {...ext}>
            Tìm trên Google
          </a>
        )}
        <button type="button" className="btn-primary" onClick={onRespin}>
          Quay món khác
        </button>
      </div>
    </section>
  );
}
