export default function QuantityInput({ value, onChange, disabled }) {
  const btn = 'pill grid h-8 w-8 place-items-center disabled:opacity-40';

  return (
    <div className="flex items-center gap-2">
      <button type="button" className={btn} onClick={() => onChange(value - 1)} disabled={disabled || value <= 1} aria-label="Decrease quantity">
        −
      </button>
      <span className="w-6 text-center" aria-live="polite">{value}</span>
      <button type="button" className={btn} onClick={() => onChange(value + 1)} disabled={disabled} aria-label="Increase quantity">
        +
      </button>
    </div>
  );
}
