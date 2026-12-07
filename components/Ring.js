// A circular score gauge. The number is real text, so screen readers get it.
export default function Ring({ value, label, size = 64 }) {
  const r = 26;
  const length = 2 * Math.PI * r;
  const tone = value >= 75 ? 'good' : value >= 40 ? 'fair' : 'low';
  return (
    <div className={`ring ring-${tone}`} style={{ width: size, height: size }}>
      <svg viewBox="0 0 64 64" aria-hidden="true">
        <circle className="ring-track" cx="32" cy="32" r={r} />
        <circle className="ring-fill" cx="32" cy="32" r={r} strokeDasharray={length} strokeDashoffset={length * (1 - value / 100)} />
      </svg>
      <span aria-label={`${label}: ${value} percent`}>{value}<small>%</small></span>
    </div>
  );
}
