import type { PartImage } from "../types";

export function PartIllustration({ image, name }: { image: PartImage; name: string }) {
  const id = `pi-${image}`;
  return (
    <svg className="part-illustration" viewBox="0 0 520 380" role="img" aria-label={`${name} illustration`}>
      <defs>
        <linearGradient id={`${id}-metal`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#f7fbfd" />
          <stop offset="0.5" stopColor="#d3dee8" />
          <stop offset="1" stopColor="#9fb2c3" />
        </linearGradient>
        <linearGradient id={`${id}-dark`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#395369" />
          <stop offset="1" stopColor="#182c3d" />
        </linearGradient>
        <linearGradient id={`${id}-glass`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#ffffff" stopOpacity="0.9" />
          <stop offset="0.5" stopColor="#bfe9f7" stopOpacity="0.45" />
          <stop offset="1" stopColor="#5faecb" stopOpacity="0.25" />
        </linearGradient>
        <linearGradient id={`${id}-gold`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#fff5cf" />
          <stop offset="0.5" stopColor="#ecc76f" />
          <stop offset="1" stopColor="#b07f2e" />
        </linearGradient>
        <pattern id={`${id}-grid`} width="20" height="20" patternUnits="userSpaceOnUse">
          <path d="M20 0H0V20" fill="none" stroke="#d5e2ec" strokeWidth="0.6" />
        </pattern>
        <filter id={`${id}-shadow`} x="-30%" y="-30%" width="160%" height="160%">
          <feDropShadow dx="0" dy="7" stdDeviation="7" floodColor="#0b2a4a" floodOpacity="0.2" />
        </filter>
      </defs>

      <rect width="520" height="380" fill="#f7fafc" />
      <rect width="520" height="380" fill={`url(#${id}-grid)`} opacity="0.8" />
      <path d="M40 330 H480" stroke="#c4d4e1" strokeWidth="1" />
      <text x="34" y="352" fontSize="9" fill="#6d8195" fontFamily="Arial, sans-serif" letterSpacing="1.4">
        COMPONENT ILLUSTRATION
      </text>
      <text x="486" y="352" textAnchor="end" fontSize="9" fill="#6d8195" fontFamily="Arial, sans-serif" letterSpacing="1.2">
        NOT TO SCALE
      </text>

      <g filter={`url(#${id}-shadow)`}>
        {image === "lamp" && (
          <g>
            <rect x="195" y="104" width="130" height="66" rx="10" fill={`url(#${id}-dark)`} stroke="#5b7388" transform="rotate(-90 260 137)" />
            <rect x="215" y="120" width="94" height="44" rx="8" fill="#243a4c" stroke="#5b7388" />
            <rect x="228" y="128" width="68" height="28" rx="10" fill={`url(#${id}-gold)`} stroke="#b07f2e" />
            <path d="M242 156 C252 132 266 158 278 132" fill="none" stroke="#fff8d9" strokeWidth="2" />
            <circle cx="260" cy="208" r="30" fill={`url(#${id}-metal)`} stroke="#7f95a8" />
            <rect x="244" y="210" width="32" height="54" rx="5" fill={`url(#${id}-dark)`} stroke="#5b7388" />
            <path d="M260 264 C260 294 286 300 304 316" fill="none" stroke="#394f62" strokeWidth="7" strokeLinecap="round" />
            <rect x="298" y="306" width="30" height="18" rx="4" fill="#c7d4df" stroke="#7f95a8" />
          </g>
        )}

        {image === "flowcell" && (
          <g>
            <rect x="190" y="126" width="150" height="138" rx="8" fill={`url(#${id}-metal)`} stroke="#7f95a8" />
            <rect x="214" y="150" width="102" height="52" rx="4" fill={`url(#${id}-glass)`} stroke="#7fa8bc" />
            <path d="M230 202 L260 202 L270 224 L290 224" fill="none" stroke="#58a7c2" strokeWidth="3" />
            <path d="M230 202 L260 202 L270 180 L290 180" fill="none" stroke="#58a7c2" strokeWidth="3" opacity="0.6" />
            <rect x="150" y="170" width="44" height="10" rx="4" fill={`url(#${id}-dark)`} />
            <path d="M150 175 C126 175 118 200 94 200" fill="none" stroke="#2b9fbd" strokeWidth="7" strokeLinecap="round" />
            <path d="M380 216 C404 216 414 238 438 238" fill="none" stroke="#2b9fbd" strokeWidth="7" strokeLinecap="round" />
            <rect x="332" y="210" width="48" height="12" rx="4" fill={`url(#${id}-dark)`} />
            <circle cx="265" cy="176" r="8" fill="#8fb6c8" stroke="#5e879c" />
            <circle cx="340" cy="150" r="5" fill="#8fa4b6" />
            <circle cx="340" cy="238" r="5" fill="#8fa4b6" />
          </g>
        )}

        {image === "optics" && (
          <g>
            <circle cx="230" cy="180" r="80" fill={`url(#${id}-dark)`} stroke="#5b7388" />
            <circle cx="230" cy="180" r="60" fill={`url(#${id}-metal)`} stroke="#8da1b3" />
            {Array.from({ length: 24 }).map((_, index) => (
              <line
                key={index}
                x1="230"
                y1="124"
                x2="230"
                y2="136"
                stroke="#7e93a5"
                strokeWidth="2"
                transform={`rotate(${index * 15} 230 180)`}
              />
            ))}
            <circle cx="230" cy="180" r="16" fill="#6f8598" />
            <rect x="330" y="130" width="54" height="100" rx="8" fill={`url(#${id}-metal)`} stroke="#7f95a8" transform="rotate(12 357 180)" />
            <path d="M330 154 L384 166" stroke="#ffffff" strokeWidth="2" opacity="0.5" />
            <path d="M200 260 C250 300 330 292 390 250" fill="none" stroke="#43c9e6" strokeWidth="2" strokeDasharray="4 5" />
          </g>
        )}

        {image === "seal" && (
          <g>
            <circle cx="260" cy="182" r="86" fill="none" stroke={`url(#${id}-metal)`} strokeWidth="26" />
            <circle cx="260" cy="182" r="86" fill="none" stroke="#7f95a8" strokeWidth="1" />
            <circle cx="260" cy="182" r="73" fill="none" stroke="#8da1b3" strokeWidth="1" />
            <circle cx="260" cy="182" r="99" fill="none" stroke="#8da1b3" strokeWidth="1" />
            <rect x="330" y="125" width="70" height="114" rx="6" fill="none" stroke="#8da1b3" strokeWidth="1" strokeDasharray="4 4" />
            <path d="M348 140 L382 140 L382 224 L348 224" fill="none" stroke="#58a7c2" strokeWidth="14" opacity="0.45" />
            <text x="365" y="252" textAnchor="middle" fontSize="9" fill="#6d8195" fontFamily="Arial, sans-serif">
              SECTION
            </text>
          </g>
        )}

        {image === "valve" && (
          <g>
            <rect x="196" y="118" width="128" height="52" rx="8" fill={`url(#${id}-metal)`} stroke="#7f95a8" />
            <rect x="212" y="170" width="96" height="104" rx="10" fill={`url(#${id}-dark)`} stroke="#5b7388" />
            {[0, 1, 2].map((index) => (
              <g key={index}>
                <circle cx={236 + index * 24} cy="214" r="7" fill="#9fb2c3" />
                <circle cx={236 + index * 24} cy="214" r="3" fill="#43a6c0" />
              </g>
            ))}
            <rect x="238" y="244" width="44" height="14" rx="4" fill="#8fa4b6" />
            <path d="M260 274 L260 306" stroke="#2b9fbd" strokeWidth="8" strokeLinecap="round" />
            <path d="M260 274 C260 300 300 304 320 320" fill="none" stroke="#394f62" strokeWidth="5" />
            <circle cx="340" cy="140" r="18" fill={`url(#${id}-metal)`} stroke="#7f95a8" />
            <circle cx="340" cy="140" r="5" fill="#587085" />
          </g>
        )}

        {image === "needle" && (
          <g>
            <rect x="196" y="118" width="34" height="68" rx="7" fill={`url(#${id}-metal)`} stroke="#7f95a8" />
            <rect x="204" y="186" width="18" height="96" rx="9" fill={`url(#${id}-metal)`} stroke="#7f95a8" />
            <path d="M205 282 L221 282 L213 320 Z" fill="#c8d6e1" stroke="#7f95a8" />
            <path d="M281 132 C320 126 340 154 334 184 C328 214 294 220 282 198 C270 176 294 156 318 164" fill="none" stroke="#2b9fbd" strokeWidth="7" strokeLinecap="round" />
            <rect x="324" y="124" width="44" height="20" rx="5" fill="#8fa4b6" stroke="#5b7388" />
          </g>
        )}

        {image === "syringe" && (
          <g>
            <rect x="226" y="104" width="68" height="176" rx="14" fill={`url(#${id}-glass)`} stroke="#7f95a8" strokeWidth="2" />
            <rect x="248" y="88" width="24" height="24" rx="5" fill="#8fa4b6" stroke="#5b7388" />
            <rect x="246" y="170" width="28" height="84" rx="5" fill="#c7d4df" stroke="#7f95a8" />
            <rect x="252" y="250" width="16" height="70" rx="5" fill={`url(#${id}-metal)`} stroke="#7f95a8" />
            <path d="M260 320 L260 338" stroke="#8fa4b6" strokeWidth="4" strokeLinecap="round" />
            <path d="M264 190 L264 230" stroke="#ffffff" strokeWidth="3" opacity="0.65" />
            <rect x="210" y="278" width="100" height="10" rx="4" fill="#8fa4b6" />
          </g>
        )}

        {image === "cone" && (
          <g>
            <path d="M198 136 L322 136 L286 276 L234 276 Z" fill={`url(#${id}-metal)`} stroke="#7f95a8" />
            <ellipse cx="260" cy="136" rx="62" ry="16" fill="#c7d4df" stroke="#7f95a8" />
            <ellipse cx="260" cy="136" rx="34" ry="8" fill="#0f2230" opacity="0.65" />
            <path d="M238 160 L282 160 L270 248 L250 248 Z" fill="#ffffff" opacity="0.18" />
            <path d="M260 276 L260 304" stroke="#8fa4b6" strokeWidth="6" strokeLinecap="round" />
            <path d="M188 118 L208 118 M312 118 L332 118" stroke="#8da1b3" strokeWidth="2" />
          </g>
        )}

        {image === "pumphead" && (
          <g>
            <rect x="170" y="118" width="180" height="142" rx="10" fill={`url(#${id}-metal)`} stroke="#7f95a8" />
            <rect x="186" y="134" width="148" height="48" rx="5" fill={`url(#${id}-dark)`} stroke="#5b7388" />
            {[0, 1].map((index) => (
              <g key={index}>
                <circle cx={232 + index * 56} cy="158" r="18" fill={`url(#${id}-metal)`} stroke="#7f95a8" />
                <circle cx={232 + index * 56} cy="158" r="7" fill="#587085" />
                <rect x={222 + index * 56} y="200" width="20" height="42" rx="8" fill="#c7d4df" stroke="#7f95a8" />
              </g>
            ))}
            <rect x="196" y="242" width="128" height="8" rx="3" fill="#8fa4b6" />
            <circle cx="186" cy="132" r="4" fill="#8fa4b6" />
            <circle cx="334" cy="132" r="4" fill="#8fa4b6" />
          </g>
        )}

        {image === "tubing" && (
          <g>
            <path d="M150 220 C180 120 250 290 300 170 C340 72 390 260 420 180" fill="none" stroke="#2b9fbd" strokeWidth="12" strokeLinecap="round" />
            <path d="M150 220 C180 120 250 290 300 170 C340 72 390 260 420 180" fill="none" stroke="#d8f2f8" strokeWidth="3" strokeLinecap="round" opacity="0.6" />
            <rect x="120" y="210" width="38" height="20" rx="4" fill={`url(#${id}-metal)`} stroke="#7f95a8" />
            <rect x="404" y="170" width="38" height="20" rx="4" fill={`url(#${id}-metal)`} stroke="#7f95a8" />
            <rect x="108" y="214" width="18" height="12" rx="3" fill={`url(#${id}-dark)`} />
            <rect x="436" y="174" width="18" height="12" rx="3" fill={`url(#${id}-dark)`} />
          </g>
        )}

        {image === "sensor" && (
          <g>
            <rect x="188" y="148" width="84" height="72" rx="8" fill={`url(#${id}-dark)`} stroke="#5b7388" />
            <circle cx="230" cy="184" r="17" fill={`url(#${id}-metal)`} stroke="#7f95a8" />
            <path d="M272 198 C320 198 330 230 380 230" fill="none" stroke="#394f62" strokeWidth="8" strokeLinecap="round" />
            <rect x="374" y="218" width="34" height="24" rx="4" fill={`url(#${id}-metal)`} stroke="#7f95a8" />
            <circle cx="212" cy="168" r="4" fill="#55d6a4" />
          </g>
        )}

        {image === "generic" && (
          <g>
            <rect x="190" y="122" width="140" height="148" rx="8" fill={`url(#${id}-metal)`} stroke="#7f95a8" />
            <rect x="206" y="138" width="108" height="34" rx="4" fill={`url(#${id}-dark)`} />
            <text x="260" y="160" textAnchor="middle" fontSize="10" fill="#a8cedc" fontFamily="Arial, sans-serif">
              QUALITY PART
            </text>
            <rect x="206" y="188" width="72" height="8" rx="3" fill="#b8c7d4" />
            <rect x="206" y="204" width="100" height="8" rx="3" fill="#c7d4df" />
            <rect x="206" y="220" width="52" height="8" rx="3" fill="#c7d4df" />
            <path d="M330 160 L370 160" stroke="#8da1b3" strokeWidth="2" />
            <path d="M362 154 L370 160 L362 166" fill="none" stroke="#8da1b3" strokeWidth="2" />
          </g>
        )}
      </g>
    </svg>
  );
}
