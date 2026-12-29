interface StudioBadgeProps {
  size?: number;
  variant?: 'cobalt' | 'white';
  className?: string;
}

/**
 * Exact @studioaisehi circular mark:
 * strictly #0A26C7 and #FEFEFE, with the "o" in "studio" rendered as a solid circle.
 */
export function StudioBadge({
  size = 40,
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
        fontFamily="'Bricolage Grotesque', 'DM Sans', system-ui, sans-serif"
        fontWeight="800"
      >
        <text x="24" y="59" fontSize="27" letterSpacing="-0.045em">
          studi
        </text>
        <circle cx="96.5" cy="50.5" r="8" />
        <text
          x="64"
          y="85"
          fontSize="26"
          textAnchor="middle"
          letterSpacing="-0.035em"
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
        className={`inline-flex flex-col leading-[0.83] font-extrabold tracking-[-0.06em] select-none ${textClass}`}
        style={{ fontFamily: "'Bricolage Grotesque', system-ui, sans-serif" }}
      >
        <span className="inline-flex items-center">
          <span>studi</span>
          <span
            aria-hidden="true"
            className={`ml-[0.04em] inline-block h-[0.6em] w-[0.6em] rounded-full ${dotClass}`}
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
        <StudioBadge size={34} variant={tone === 'white' ? 'white' : 'cobalt'} />
      )}
      <span
        className={`inline-flex items-baseline gap-1 text-[17px] font-extrabold tracking-[-0.045em] ${textClass}`}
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
