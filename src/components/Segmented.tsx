import { useId } from 'react';

export function Segmented<T>({ label, options, value, onPick }: { label: string; options: [T, string][]; value: T; onPick(v: T): void }) {
  // Không ghép nhãn vào id: nhãn có dấu cách thì aria-labelledby không tìm thấy.
  const id = useId();
  return (
    <div className="seg-row">
      <span className="seg-label" id={id}>
        {label}
      </span>
      <div className="segmented" role="group" aria-labelledby={id}>
        {options.map(([v, text]) => (
          <button key={text} type="button" aria-pressed={v === value} onClick={() => onPick(v)}>
            {text}
          </button>
        ))}
      </div>
    </div>
  );
}
