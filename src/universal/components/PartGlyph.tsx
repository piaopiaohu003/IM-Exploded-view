import type { ReactNode } from "react";
import type { PartGlyph as PartGlyphName } from "../types";

const paths: Record<PartGlyphName, ReactNode> = {
  pump: (
    <>
      <rect x="9" y="14" width="24" height="20" rx="3" />
      <circle cx="21" cy="24" r="6" />
      <path d="M33 24h7M14 14V9h9" />
      <path d="M12 34v5h18" />
    </>
  ),
  seal: (
    <>
      <circle cx="24" cy="24" r="14" />
      <circle cx="24" cy="24" r="8" />
      <circle cx="24" cy="24" r="3" fill="currentColor" stroke="none" opacity="0.5" />
    </>
  ),
  valve: (
    <>
      <path d="M24 7 38 15v18L24 41 10 33V15z" />
      <circle cx="24" cy="24" r="6" />
      <path d="M24 18V9M24 39v-9M18 24h-8M40 24h-8" />
    </>
  ),
  lamp: (
    <>
      <path d="M17 33h14M18 38h12M19 29a9 9 0 1 1 10 0v4H19z" />
      <path d="M24 7v3M10 17l2.5 1.5M38 17l-2.5 1.5M9 31h3M36 31h3" />
    </>
  ),
  flowcell: (
    <>
      <rect x="12" y="12" width="24" height="24" rx="3" />
      <path d="M17 12v24M31 12v24M12 24h6M30 24h6" />
      <path d="M5 24h7M36 24h7" />
    </>
  ),
  column: (
    <>
      <rect x="18" y="7" width="12" height="34" rx="2" />
      <path d="M18 13h12M18 35h12M24 7V3M24 41v4" />
      <path d="M21 20h6M21 26h6M21 32h6" opacity="0.55" />
    </>
  ),
  cone: (
    <>
      <path d="M13 9h22L28 38h-8z" />
      <path d="M18 18h12M20 27h8M24 38v5" />
    </>
  ),
  probe: (
    <>
      <path d="M7 38 31 14l6 6L13 44z" />
      <path d="M31 14l4-4 7 7-4 4" />
      <path d="M7 38l-3 7 7-3" />
    </>
  ),
  board: (
    <>
      <rect x="7" y="10" width="34" height="28" rx="2" />
      <rect x="17" y="18" width="14" height="12" rx="1" />
      <path d="M7 16h6M7 24h4M7 32h6M35 16h6M39 24h3M35 32h6M24 10v-4" />
    </>
  ),
  tubing: (
    <>
      <path d="M7 16c8 0 8 16 16 16s8-16 16-16" />
      <path d="M7 10v12M41 10v12" />
      <path d="M11 16h1M36 16h1" opacity="0.6" />
    </>
  ),
  sensor: (
    <>
      <circle cx="24" cy="24" r="8" />
      <path d="M24 8v5M24 35v5M8 24h5M35 24h5" />
      <path d="M13 13l4 4M31 31l4 4M35 13l-4 4M17 31l-4 4" opacity="0.55" />
    </>
  ),
  generic: (
    <>
      <path d="M24 7 40 16v16L24 41 8 32V16z" />
      <path d="M8 16l16 9 16-9M24 25v16" />
    </>
  ),
};

export function PartGlyph({ glyph, size = 44 }: { glyph: PartGlyphName; size?: number }) {
  return (
    <svg
      className="at-glyph"
      width={size}
      height={size}
      viewBox="0 0 48 48"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {paths[glyph]}
    </svg>
  );
}
