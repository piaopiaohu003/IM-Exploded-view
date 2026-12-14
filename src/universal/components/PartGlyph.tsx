import type { PartGlyph as Glyph } from "../types";

const PATHS: Record<Glyph, string[]> = {
  pump: ["M5 12h14v12H5z", "M9 12V7h6v5", "M12 24v4", "M3 16h2M19 16h2"],
  seal: ["M12 4a8 8 0 100 16 8 8 0 000-16z", "M12 9a3 3 0 100 6 3 3 0 000-6z"],
  valve: ["M4 12h16", "M12 4v16", "M9 7l6 0", "M7 12l5-5 5 5-5 5z"],
  lamp: ["M9 3h6v4H9z", "M10 7h4v9a2 2 0 01-4 0z", "M8 21h8", "M12 18v3"],
  cell: ["M4 9h16v6H4z", "M8 9V6M16 9V6", "M8 15v3M16 15v3", "M4 12h16"],
  needle: ["M12 3v13", "M10 16h4l-2 5z", "M9 3h6"],
  loop: ["M7 5h10v4H7z", "M17 7a5 5 0 010 10H7", "M7 17a5 5 0 010-10"],
  filter: ["M5 4h14l-5 8v7l-4 2v-9z", "M5 4h14"],
  tubing: ["M4 6c6 0 6 6 12 6s4-6 8-6", "M4 18c6 0 6-6 12-6s4 6 8 6"],
  board: ["M5 5h14v14H5z", "M9 5v3M15 5v3M9 16v3M15 16v3", "M9 10h6v4H9z"],
  detector: ["M4 8h16v9H4z", "M8 17v3M16 17v3", "M8 12h8", "M15 12h.01"],
  source: ["M4 12h5", "M9 8l8 4-8 4z", "M17 8v8", "M20 6v12"],
  quad: ["M4 8h16M4 16h16", "M8 8v8M16 8v8", "M10 12h4"],
  generic: ["M6 6h12v12H6z", "M9 9h6v6H9z"],
};

export function PartGlyph({ glyph, size = 30 }: { glyph: Glyph; size?: number }) {
  const paths = PATHS[glyph] ?? PATHS.generic;
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      {paths.map((d, i) => (
        <path key={i} d={d} />
      ))}
    </svg>
  );
}
