interface SumisuMascotProps {
  /** 'working' for dashboard, 'celebrate' for completion screen, 'reading' for empty assets */
  pose?: 'working' | 'celebrate' | 'reading';
  size?: number;
  className?: string;
}

/**
 * Pure SVG pixel-art mascot "すみす" operating a laptop.
 * Drawn on a crisp 24x24 pixel grid with shapeRendering="crispEdges" (no external images).
 */
export function SumisuMascot({
  pose = 'working',
  size = 64,
  className = '',
}: SumisuMascotProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      shapeRendering="crispEdges"
      role="img"
      aria-label="ノートパソコンを操作するドット絵マスコット「すみす」"
      className={`shrink-0 ${className}`}
    >
      {/* Subtle pixel ground line */}
      <rect x="2" y="21" width="20" height="1" fill="#1A1D24" className="dark:fill-[#5E6982]" />

      {/* Celebrate pixel sparkles (crisp squares, no emojis) */}
      {pose === 'celebrate' && (
        <>
          <rect x="2" y="3" width="2" height="2" fill="#1D6B4B" className="dark:fill-[#5EC295]" />
          <rect x="20" y="2" width="2" height="2" fill="#223A5E" className="dark:fill-[#7EA6D6]" />
          <rect x="21" y="7" width="1" height="1" fill="#1D6B4B" className="dark:fill-[#5EC295]" />
          <rect x="1" y="8" width="1" height="1" fill="#223A5E" className="dark:fill-[#7EA6D6]" />
        </>
      )}

      {/* Character Head: Hair & silhouette (Sumi ink) */}
      <rect x="7" y="2" width="10" height="2" fill="#1A1D24" />
      <rect x="6" y="3" width="12" height="2" fill="#1A1D24" />
      <rect x="5" y="5" width="2" height="6" fill="#1A1D24" />
      <rect x="17" y="5" width="2" height="6" fill="#1A1D24" />
      {/* Hair highlight pixel */}
      <rect x="8" y="3" width="3" height="1" fill="#3B4254" />

      {/* Face fill (warm paper cream) */}
      <rect x="7" y="5" width="10" height="7" fill="#F6EFE2" />
      {/* Bangs */}
      <rect x="7" y="5" width="3" height="1" fill="#1A1D24" />
      <rect x="14" y="5" width="3" height="1" fill="#1A1D24" />

      {/* Pixel glasses frame + eyes */}
      <rect x="7" y="7" width="4" height="3" fill="#1A1D24" />
      <rect x="13" y="7" width="4" height="3" fill="#1A1D24" />
      <rect x="11" y="8" width="2" height="1" fill="#1A1D24" />
      {/* Glass lenses */}
      <rect x="8" y="8" width="2" height="1" fill="#FFFFFF" />
      <rect x="14" y="8" width="2" height="1" fill="#FFFFFF" />
      {/* Pupils */}
      <rect
        x={pose === 'reading' ? 9 : 8}
        y="8"
        width="1"
        height="1"
        fill="#1A1D24"
      />
      <rect
        x={pose === 'reading' ? 15 : 14}
        y="8"
        width="1"
        height="1"
        fill="#1A1D24"
      />

      {/* Mouth */}
      {pose === 'celebrate' ? (
        <>
          <rect x="10" y="10" width="4" height="1" fill="#1A1D24" />
          <rect x="11" y="11" width="2" height="1" fill="#B53D30" />
        </>
      ) : (
        <rect x="11" y="10" width="2" height="1" fill="#1A1D24" />
      )}

      {/* Body / Indigo sweater */}
      <rect x="6" y="12" width="12" height="1" fill="#1A1D24" />
      <rect x="5" y="13" width="14" height="5" fill="#223A5E" />
      <rect x="5" y="13" width="1" height="5" fill="#1A1D24" />
      <rect x="18" y="13" width="1" height="5" fill="#1A1D24" />
      {/* Collar detail */}
      <rect x="10" y="13" width="4" height="1" fill="#FBFBF9" />

      {/* Raised arm for celebrate pose */}
      {pose === 'celebrate' && (
        <>
          <rect x="3" y="10" width="2" height="4" fill="#223A5E" />
          <rect x="3" y="9" width="2" height="1" fill="#F6EFE2" />
          <rect x="2" y="10" width="1" height="4" fill="#1A1D24" />
        </>
      )}

      {/* Pixel Laptop in front of Sumisu */}
      {/* Laptop lid / back & screen frame */}
      <rect x="7" y="15" width="11" height="5" fill="#1A1D24" />
      <rect x="8" y="16" width="9" height="3" fill="#E8EEF6" className="dark:fill-[#C9DAEE]" />
      {/* Tiny pixel code/diagram bars on laptop screen */}
      <rect x="9" y="17" width="4" height="1" fill="#223A5E" />
      <rect x="14" y="17" width="2" height="1" fill="#1D6B4B" />
      <rect x="9" y="18" width="6" height="1" fill="#6F85A3" />

      {/* Laptop base / keyboard deck */}
      <rect x="5" y="20" width="15" height="1" fill="#1A1D24" />
      <rect x="6" y="19" width="13" height="1" fill="#D5D2C8" />
      {/* Hands typing on keyboard */}
      <rect x="6" y="18" width="2" height="1" fill="#F6EFE2" />
      <rect x="17" y="18" width="2" height="1" fill="#F6EFE2" />
    </svg>
  );
}
