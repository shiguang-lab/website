export function ZhixuMark({ className = '' }: { className?: string }) {
  const classes = ['zhixu-mark', className].filter(Boolean).join(' ');

  return (
    <span className={classes} aria-hidden="true">
      <svg viewBox="0 0 24 24" fill="none">
        <rect x="4" y="4" width="6.5" height="6.5" rx="1.6" stroke="currentColor" strokeWidth="2" />
        <rect x="13.5" y="4" width="6.5" height="6.5" rx="1.6" stroke="currentColor" strokeWidth="2" />
        <rect x="4" y="13.5" width="6.5" height="6.5" rx="1.6" stroke="currentColor" strokeWidth="2" />
        <path d="M16.75 13.75v6M13.75 16.75h6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
      </svg>
    </span>
  );
}
