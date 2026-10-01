export function QueenIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
      <g stroke="var(--queen-ink)" strokeWidth="2.5" strokeLinejoin="round" strokeLinecap="round">
        <path
          d="M12 22 L18 40 L46 40 L52 22 L41 32 L42 16 L35 30 L32 11 L29 30 L22 16 L23 32 Z"
          fill="var(--queen-gold)"
        />
        {[
          [12, 21, 3.2],
          [22, 15, 3.2],
          [32, 9.5, 3.6],
          [42, 15, 3.2],
          [52, 21, 3.2],
        ].map(([cx, cy, r]) => (
          <circle key={cx} cx={cx} cy={cy} r={r} fill="var(--queen-jewel)" />
        ))}
        <path d="M17 40 Q32 45 47 40 L47 44 Q32 49 17 44 Z" fill="var(--queen-gold-deep)" />
        <path d="M21 45 C23 50 19 53 16 55 L48 55 C45 53 41 50 43 45 Q32 49 21 45 Z" fill="var(--queen-gold)" />
        <rect x="11" y="55" width="42" height="6" rx="3" fill="var(--queen-gold-deep)" />
      </g>
    </svg>
  );
}
