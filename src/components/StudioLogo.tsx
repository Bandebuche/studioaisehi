interface StudioBadgeProps {
  size?: number;
  variant?: 'cobalt' | 'white';
  className?: string;
}

/**
 * Circular @studioaisehi brand emblem with generous breathing room inside the rim
 * so "studi● / Aisehi" stays crisp and legible even at 38–42px in the navbar.
 */
export function StudioBadge({
  size = 42,
  variant = 'cobalt',
  className = '',
}: StudioBadgeProps) {
  const bg = variant === 'cobalt' ? '#0A26C7' : '#FEFEFE';
  const fg = variant === 'cobalt' ? '#FEFEFE' : '#0A26C7';

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 128 128"
      role="img"
      aria-label="Studio Aisehi logo"
      className={`shrink-0 ${className}`}
    >
      <circle cx="64" cy="64" r="64" fill={bg} />
      <g
        fill={fg}
        fontFamily="'DM Sans', system-ui, -apple-system, sans-serif"
        fontWeight="800"
      >
        <text
          x="56"
          y="56"
          fontSize="24"
          textAnchor="middle"
          letterSpacing="-0.025em"
        >
          studi
        </text>
        <circle cx="93.5" cy="49.5" r="7.2" />
        <text
          x="64"
          y="85"
          fontSize="23"
          textAnchor="middle"
          letterSpacing="-0.02em"
        >
          Aisehi
        </text>
      </g>
    </svg>
  );
}

interface StudioWordmarkProps {
  tone?: 'cobalt' | 'white';
  showBadge?: boolean;
  size?: 'sm' | 'poster';
}

export function StudioWordmark({
  tone = 'cobalt',
  showBadge = true,
  size = 'sm',
}: StudioWordmarkProps) {
  const textClass = tone === 'white' ? 'text-[#FEFEFE]' : 'text-[#0A26C7]';
  const dotClass = tone === 'white' ? 'bg-[#FEFEFE]' : 'bg-[#0A26C7]';

  if (size === 'poster') {
    return (
      <span
        className={`inline-flex flex-col leading-[0.86] font-extrabold tracking-[-0.055em] select-none ${textClass}`}
        style={{ fontFamily: "'Bricolage Grotesque', system-ui, sans-serif" }}
      >
        <span className="inline-flex items-center">
          <span>studi</span>
          <span
            aria-hidden="true"
            className={`ml-[0.04em] inline-block h-[0.58em] w-[0.58em] rounded-full ${dotClass}`}
          />
          <span className="sr-only">o</span>
        </span>
        <span>Aisehi</span>
      </span>
    );
  }

  return (
    <span className="inline-flex items-center gap-2.5 select-none">
      {showBadge && (
        <StudioBadge size={38} variant={tone === 'white' ? 'white' : 'cobalt'} />
      )}
      <span
        className={`inline-flex items-baseline gap-1 text-[17px] font-extrabold tracking-[-0.04em] ${textClass}`}
        style={{ fontFamily: "'Bricolage Grotesque', system-ui, sans-serif" }}
      >
        <span className="inline-flex items-center">
          studi
          <span
            aria-hidden="true"
            className={`ml-[1.5px] inline-block h-[8.5px] w-[8.5px] -translate-y-[0.5px] rounded-full ${dotClass}`}
          />
          <span className="sr-only">o</span>
        </span>
        <span>Aisehi</span>
      </span>
    </span>
  );
}
