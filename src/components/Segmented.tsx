export function Segmented<T>({ label, options, value, onPick }: { label: string; options: [T, string][]; value: T; onPick(v: T): void }) {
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
