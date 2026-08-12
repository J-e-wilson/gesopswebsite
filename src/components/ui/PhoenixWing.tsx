const FEATHER_ANGLES = [-64, -43, -22, -1, 20, 41, 62];

/**
 * Abstract feather fan derived from the crest's rising phoenix — the site's
 * one signature graphic motif, not a literal copy of the mark. Single wing;
 * mirror with `-scale-x-100` for the opposite side.
 */
export function PhoenixWing({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 200 200" fill="none" className={className} aria-hidden="true">
      <g transform="translate(100 190)">
        {FEATHER_ANGLES.map((angle, i) => (
          <path
            key={angle}
            transform={`rotate(${angle})`}
            d={`M0,0 C-${16 + i * 1.5},-${60 + i * 12} -${6 + i} -${150 + i * 4} 0,-${168 + i * 3} C ${6 + i},-${150 + i * 4} ${16 + i * 1.5},-${60 + i * 12} 0,0 Z`}
            fill="currentColor"
            opacity={0.14 + i * 0.015}
          />
        ))}
      </g>
    </svg>
  );
}
