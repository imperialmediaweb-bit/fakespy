/* The mark: an ink-red stamp, set slightly askew like a clipping on a swipe file,
   carrying a serif A. The wordmark ends in a full stop: the ad that stops the scroll. */
function Mark({ size }: { size: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <g transform="rotate(-6 20 20)">
        <rect x="4" y="4" width="32" height="32" rx="3" fill="#c2381a" />
        <rect x="6.5" y="6.5" width="27" height="27" rx="1.5" stroke="#fffaf1" strokeOpacity="0.35" strokeWidth="1" />
        <text x="20" y="28.5" textAnchor="middle" fontFamily="'Fraunces Variable', Georgia, serif" fontWeight="700" fontSize="23" fill="#fffaf1">A</text>
      </g>
    </svg>
  );
}

export function AdxuraLogo({ size = 'default', className = '' }: { size?: 'sm' | 'default' | 'lg'; className?: string }) {
  const dims = { sm: { mark: 28, text: 'text-[1.3rem]' }, default: { mark: 32, text: 'text-[1.5rem]' }, lg: { mark: 40, text: 'text-[1.9rem]' } };
  const d = dims[size];
  return (
    <span className={`inline-flex items-center gap-1.5 ${className}`}>
      <Mark size={d.mark} />
      <span className={`${d.text} leading-none font-semibold tracking-[-0.03em] text-foreground`} style={{ fontFamily: "'Fraunces Variable', Georgia, serif" }}>
        Adxura<span className="text-primary">.</span>
      </span>
    </span>
  );
}

export function AdxuraIcon({ size = 24 }: { size?: number }) {
  return <Mark size={size} />;
}
