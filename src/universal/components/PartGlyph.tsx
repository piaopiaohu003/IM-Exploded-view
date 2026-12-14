import type { PartGlyph as GlyphName } from "../types";

export function PartGlyph({ glyph = "generic", size = 34 }: { glyph?: GlyphName; size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 40 40" aria-hidden="true">
      <g fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        {glyph === "pump" && (
          <>
            <rect x="7" y="14" width="20" height="12" rx="2" />
            <path d="M27 18h6v4h-6M11 14V9h6v5M12 26v5" />
            <circle cx="19" cy="20" r="2.6" />
          </>
        )}
        {glyph === "seal" && (
          <>
            <circle cx="20" cy="20" r="10" />
            <circle cx="20" cy="20" r="5" />
            <path d="M20 4v4M20 32v4M4 20h4M32 20h4" />
          </>
        )}
        {glyph === "valve" && (
          <>
            <circle cx="20" cy="20" r="8" />
            <path d="M20 12V6M20 6h7M6 20h6M20 28v6M28 20h6" />
            <circle cx="20" cy="20" r="2" />
          </>
        )}
        {glyph === "probe" && (
          <>
            <path d="M23 5l5 5-12 12-5 8 8-5 12-12" />
            <path d="M11 25l4 4" />
            <path d="M28 8l3-3" />
          </>
        )}
        {glyph === "tubing" && (
          <>
            <path d="M6 30c0-8 6-8 6-14s6-6 6-6h10" />
            <path d="M28 6h6v6" />
            <circle cx="6" cy="30" r="2" />
          </>
        )}
        {glyph === "sensor" && (
          <>
            <rect x="12" y="6" width="16" height="20" rx="3" />
            <path d="M18 26v4h4v-4M16 32h8" />
            <path d="M17 12h6M17 17h6" />
          </>
        )}
        {glyph === "lamp" && (
          <>
            <path d="M20 6a9 9 0 0 1 5 16v4H15v-4A9 9 0 0 1 20 6z" />
            <path d="M16 30h8M17 34h6" />
          </>
        )}
        {glyph === "flowcell" && (
          <>
            <rect x="6" y="14" width="24" height="12" rx="3" />
            <path d="M30 20h5M6 20H1M12 14v12M24 14v12" />
          </>
        )}
        {glyph === "board" && (
          <>
            <rect x="7" y="7" width="26" height="26" rx="2" />
            <path d="M13 13h6v6h-6zM24 13h4M24 18h4M13 26h14M13 30h8" />
          </>
        )}
        {glyph === "cone" && (
          <>
            <path d="M9 8h22l-6 14v10h-10V22z" />
            <path d="M14 22h12" />
          </>
        )}
        {glyph === "generic" && (
          <>
            <rect x="8" y="8" width="24" height="24" rx="3" />
            <path d="M8 16h24M16 16v16" />
          </>
        )}
      </g>
    </svg>
  );
}
