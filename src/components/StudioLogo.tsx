interface StudioBadgeProps {
  size?: number;
  variant?: 'accent' | 'ink';
  className?: string;
}

/**
 * Circular @studioaisehi emblem with generous inner safe-zone padding so
 * "studi● / Aisehi" stays crisp and uncrowded even at 44px in the top navbar.
 */
export function StudioBadge({
  size = 44,
  variant = 'accent',
  className = '',
}: StudioBadgeProps) {
  const bg = variant === 'ink' ? '#141413' : '#1E40AF';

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
        fill="#F6F4EF"
        fontFamily="'Plus Jakarta Sans', system-ui, -apple-system, sans-serif"
        fontWeight="800"
      >
        <text
          x="55"
          y="56"
          fontSize="21"
          textAnchor="middle"
          letterSpacing="-0.02em"
        >
          studi
        </text>
        <circle cx="91" cy="49.5" r="6.4" />
        <text
          x="64"
          y="83"
          fontSize="20.5"
          textAnchor="middle"
          letterSpacing="-0.015em"
        >
          Aisehi
        </text>
      </g>
    </svg>
  );
}

interface StudioWordmarkProps {
  size?: 'sm' | 'poster';
}

export function StudioWordmark({ size = 'sm' }: StudioWordmarkProps) {
  if (size === 'poster') {
    return (
      <span className="font-kinetic-bold inline-flex flex-col leading-[0.88] text-[#141413] tracking-[-0.04em] select-none">
        <span className="inline-flex items-center">
          <span>studi</span>
          <span
            aria-hidden="true"
            className="ml-[0.04em] inline-block h-[0.52em] w-[0.52em] rounded-full bg-[#1E40AF]"
          />
          <span className="sr-only">o</span>
        </span>
        <span>Aisehi</span>
      </span>
    );
  }

  return (
    <span className="font-kinetic-bold inline-flex items-baseline gap-1 text-[17px] text-[#141413] select-none">
      <span className="inline-flex items-center">
        studi
        <span
          aria-hidden="true"
          className="ml-[1.5px] inline-block h-[8px] w-[8px] -translate-y-[0.5px] rounded-full bg-[#1E40AF]"
        />
        <span className="sr-only">o</span>
      </span>
      <span>Aisehi</span>
    </span>
  );
}
