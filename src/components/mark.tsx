export function Paw({ className = "paw-o" }: { className?: string }) {
  return (
    <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
      <ellipse cx="32" cy="44" rx="13" ry="11" fill="currentColor" />
      <circle cx="16" cy="24" r="6.2" fill="currentColor" />
      <circle cx="27.5" cy="15" r="5.8" fill="currentColor" />
      <circle cx="40" cy="14.5" r="5.8" fill="currentColor" />
      <circle cx="50.5" cy="24.5" r="6" fill="currentColor" />
    </svg>
  );
}

export function Wordmark({ className = "" }: { className?: string }) {
  return (
    <span className={`wordmark ${className}`.trim()} aria-label="Snowfox Vodka">
      <span aria-hidden="true">Snowf</span>
      <Paw />
      <span aria-hidden="true">x Vodka</span>
    </span>
  );
}
