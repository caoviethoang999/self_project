import type { Dish } from '../data/types';
import type { HistoryEntry } from '../logic/storage';

interface Props {
  entries: HistoryEntry[];
  dishes: Map<string, Dish>;
}

const fmt = new Intl.DateTimeFormat('vi-VN', { hour: '2-digit', minute: '2-digit', day: '2-digit', month: '2-digit' });

export function History({ entries, dishes }: Props) {
  if (entries.length === 0) return null;
  return (
    <details className="panel history">
      <summary>Đã quay gần đây ({entries.length})</summary>
      <ul>
        {entries.map((e) => {
          const d = dishes.get(e.dishId);
          return d ? (
            <li key={`${e.dishId}-${e.at}`}>
              <span>
                {d.emoji} {d.name}
              </span>
              <time dateTime={new Date(e.at).toISOString()}>{fmt.format(e.at)}</time>
            </li>
          ) : null;
        })}
      </ul>
    </details>
  );
}
