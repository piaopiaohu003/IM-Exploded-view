import type { SceneId } from "../types";

interface InstrumentSceneProps {
  scene: SceneId;
  view?: string;
  label?: string;
}

function SceneDefs() {
  return (
    <defs>
      <linearGradient id="chassisFace" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor="#f4f7fa" />
        <stop offset="0.55" stopColor="#dbe3eb" />
        <stop offset="1" stopColor="#bcc9d6" />
      </linearGradient>
      <linearGradient id="chassisSide" x1="0" y1="0" x2="1" y2="0">
        <stop offset="0" stopColor="#9eafc0" />
        <stop offset="1" stopColor="#7e91a4" />
      </linearGradient>
      <linearGradient id="chassisInner" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor="#33495f" />
        <stop offset="1" stopColor="#162838" />
      </linearGradient>
      <linearGradient id="metal" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor="#f9fbfd" />
        <stop offset="0.45" stopColor="#d8e0e8" />
        <stop offset="1" stopColor="#a8b7c6" />
      </linearGradient>
      <linearGradient id="metalDark" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor="#9eafc0" />
        <stop offset="1" stopColor="#63788c" />
      </linearGradient>
      <linearGradient id="glass" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stopColor="#f4fbff" stopOpacity="0.8" />
        <stop offset="0.5" stopColor="#c5e9f7" stopOpacity="0.35" />
        <stop offset="1" stopColor="#6cb8d8" stopOpacity="0.25" />
      </linearGradient>
      <linearGradient id="cyan" x1="0" y1="0" x2="1" y2="0">
        <stop offset="0" stopColor="#00658f" />
        <stop offset="1" stopColor="#21b6d9" />
      </linearGradient>
      <linearGradient id="lampGlass" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stopColor="#fff8dd" />
        <stop offset="0.55" stopColor="#f5c96a" />
        <stop offset="1" stopColor="#b8802b" />
      </linearGradient>
      <pattern id="gridPattern" width="24" height="24" patternUnits="userSpaceOnUse">
        <path d="M24 0H0V24" fill="none" stroke="#c9d8e5" strokeWidth="0.6" />
      </pattern>
      <filter id="sceneShadow" x="-20%" y="-20%" width="140%" height="150%">
        <feDropShadow dx="0" dy="8" stdDeviation="9" floodColor="#0b2a4a" floodOpacity="0.18" />
      </filter>
      <filter id="softShadow" x="-30%" y="-30%" width="160%" height="160%">
        <feDropShadow dx="0" dy="3" stdDeviation="3" floodColor="#0b2a4a" floodOpacity="0.22" />
      </filter>
      <filter id="ledGlow" x="-200%" y="-200%" width="500%" height="500%">
        <feGaussianBlur stdDeviation="3" result="blur" />
        <feMerge>
          <feMergeNode in="blur" />
          <feMergeNode in="SourceGraphic" />
        </feMerge>
      </filter>
    </defs>
  );
}

function Screw({ x, y }: { x: number; y: number }) {
  return (
    <g>
      <circle cx={x} cy={y} r="4.5" fill="#8fa2b5" stroke="#60758a" strokeWidth="0.8" />
      <path d={`M${x - 2.4} ${y}h4.8`} stroke="#dbe6ef" strokeWidth="1.1" />
    </g>
  );
}

function Vent({ x, y, w, h, rows = 5 }: { x: number; y: number; w: number; h: number; rows?: number }) {
  const gap = h / (rows + 1);
  return (
    <g opacity="0.6">
      {Array.from({ length: rows }).map((_, index) => (
        <line
          key={index}
          x1={x}
          x2={x + w}
          y1={y + gap * (index + 1)}
          y2={y + gap * (index + 1)}
          stroke="#6d8195"
          strokeWidth="1.4"
          strokeLinecap="round"
        />
      ))}
    </g>
  );
}

function StatusLed({ x, y, color = "#55d6a4" }: { x: number; y: number; color?: string }) {
  return (
    <g filter="url(#ledGlow)">
      <circle cx={x} cy={y} r="3.4" fill={color} />
    </g>
  );
}

function Tube({
  d,
  color = "#2b9fbd",
  dashed = false,
  width = 3,
}: {
  d: string;
  color?: string;
  dashed?: boolean;
  width?: number;
}) {
  return (
    <g fill="none" strokeLinecap="round">
      <path d={d} stroke="#496071" strokeWidth={width + 2.2} opacity="0.55" />
      <path
        d={d}
        stroke={color}
        strokeWidth={width}
        strokeDasharray={dashed ? "5 6" : undefined}
      />
      <path d={d} stroke="#ffffff" strokeWidth={0.8} opacity="0.45" />
    </g>
  );
}

function Bench({ y = 466 }: { y?: number }) {
  return (
    <g>
      <ellipse cx="400" cy={y + 7} rx="300" ry="12" fill="#0b2a4a" opacity="0.09" />
      <line x1="82" y1={y} x2="718" y2={y} stroke="#9fb2c4" strokeWidth="2" />
      <line x1="82" y1={y + 4} x2="718" y2={y + 4} stroke="#c9d8e5" strokeWidth="1" />
    </g>
  );
}

function ModuleStackScene() {
  return (
    <g>
      <Bench y={470} />

      {/* Solvent tray */}
      <g filter="url(#softShadow)">
        <rect x="512" y="74" width="196" height="16" rx="4" fill="url(#metal)" stroke="#8799ab" />
        <rect x="526" y="90" width="10" height="48" fill="#93a6b8" />
        <rect x="684" y="90" width="10" height="48" fill="#93a6b8" />
        {[0, 1, 2, 3].map((index) => {
          const cx = 538 + index * 44;
          return (
            <g key={index}>
              <rect x={cx - 14} y={52} width="28" height="24" rx="5" fill="#e9f6fa" stroke="#8ea9bb" />
              <rect x={cx - 7} y={44} width="14" height="9" rx="2" fill="#4c7791" />
              <text x={cx} y={42} textAnchor="middle" fontSize="9" fill="#4f6577" fontFamily="Arial, sans-serif">
                {String.fromCharCode(65 + index)}
              </text>
            </g>
          );
        })}
      </g>

      {/* Solvent lines */}
      <Tube d="M538 76 C520 96 500 120 470 148" color="#2b9fbd" width={2.2} />
      <Tube d="M582 76 C560 100 540 120 500 150" color="#7c9f37" width={2.2} />
      <Tube d="M626 76 C610 100 590 118 540 152" color="#c9852f" width={2.2} />
      <Tube d="M670 76 C650 104 630 122 570 155" color="#9a6db5" width={2.2} />

      {/* QSM */}
      <g filter="url(#sceneShadow)">
        <path d="M448 138 L468 126 L468 210 L448 222 Z" fill="url(#chassisSide)" />
        <rect x="180" y="138" width="268" height="84" rx="7" fill="url(#chassisFace)" stroke="#8497a9" />
        <rect x="192" y="150" width="244" height="60" rx="3" fill="#eef3f7" stroke="#b6c4d1" />
        <rect x="204" y="160" width="72" height="34" rx="3" fill="#12314d" />
        <text x="240" y="182" textAnchor="middle" fontSize="12" fill="#8fe0ef" fontFamily="Arial, sans-serif">
          QSM
        </text>
        <text x="292" y="174" fontSize="8.5" fill="#5f7284" fontFamily="Arial, sans-serif">
          ACQUITY UPLC
        </text>
        <text x="292" y="188" fontSize="8.5" fill="#5f7284" fontFamily="Arial, sans-serif">
          H-CLASS PLUS
        </text>
        <StatusLed x={414} y={164} />
        <Screw x={196} y={208} />
        <Screw x={432} y={208} />
      </g>

      {/* SM */}
      <g filter="url(#sceneShadow)">
        <path d="M448 238 L468 226 L468 318 L448 330 Z" fill="url(#chassisSide)" />
        <rect x="180" y="238" width="268" height="92" rx="7" fill="url(#chassisFace)" stroke="#8497a9" />
        <rect x="192" y="250" width="244" height="68" rx="3" fill="#eef3f7" stroke="#b6c4d1" />
        <rect x="204" y="259" width="108" height="50" rx="4" fill="url(#glass)" stroke="#9bb6c8" />
        {[0, 1, 2].map((row) => (
          <g key={row}>
            {[0, 1, 2, 3, 4].map((col) => (
              <circle
                key={col}
                cx={218 + col * 18}
                cy={272 + row * 13}
                r="3"
                fill="#b7d9e8"
                stroke="#7ea8bd"
                strokeWidth="0.6"
              />
            ))}
          </g>
        ))}
        <rect x="330" y="258" width="92" height="20" rx="3" fill="#12314d" />
        <text x="376" y="272" textAnchor="middle" fontSize="8.5" fill="#8fe0ef" fontFamily="Arial, sans-serif">
          SM-FTN
        </text>
        <StatusLed x={414} y={292} />
        <Screw x={196} y={316} />
        <Screw x={432} y={316} />
      </g>

      {/* CM */}
      <g filter="url(#sceneShadow)">
        <path d="M448 346 L468 334 L468 424 L448 436 Z" fill="url(#chassisSide)" />
        <rect x="180" y="346" width="268" height="90" rx="7" fill="url(#chassisFace)" stroke="#8497a9" />
        <rect x="192" y="358" width="244" height="66" rx="3" fill="#eef3f7" stroke="#b6c4d1" />
        <g opacity="0.85">
          {[0, 1, 2, 3, 4].map((index) => (
            <rect
              key={index}
              x={210 + index * 42}
              y={372}
              width="28"
              height="38"
              rx="3"
              fill="#c8d8e5"
              stroke="#8fa6b9"
            />
          ))}
        </g>
        <text x="318" y="392" fontSize="9" fill="#4f6577" fontFamily="Arial, sans-serif">
          CM-A
        </text>
        <StatusLed x={414} y={404} />
        <Screw x={196} y={424} />
        <Screw x={432} y={424} />
      </g>

      <text x="400" y="490" textAnchor="middle" fontSize="10" fill="#5f7284" fontFamily="Arial, sans-serif" letterSpacing="1.5">
        ACQUITY UPLC H-CLASS PLUS SYSTEM
      </text>
    </g>
  );
}

function ModuleScene({ view }: { view: string }) {
  if (view === "rear") {
    return (
      <g>
        <Bench />
        <g filter="url(#sceneShadow)">
          <rect x="130" y="80" width="540" height="370" rx="10" fill="url(#chassisFace)" stroke="#8497a9" />
          <rect x="160" y="110" width="480" height="300" rx="5" fill="#dde5ec" stroke="#a9b8c6" />
          <rect x="190" y="140" width="170" height="110" rx="4" fill="#c3d0dc" stroke="#94a7b8" />
          <Vent x={210} y={160} w={130} h={70} rows={5} />
          <rect x="400" y="140" width="80" height="60" rx="4" fill="#b6c5d3" stroke="#879aac" />
          <rect x="516" y="140" width="96" height="140" rx="4" fill="#c8d4df" stroke="#94a7b8" />
          <circle cx="564" cy="190" r="28" fill="#90a4b6" stroke="#6d8195" />
          <circle cx="564" cy="190" r="18" fill="#c8d5e0" stroke="#879aac" />
          <rect x="220" y="300" width="130" height="70" rx="4" fill="#b6c5d3" stroke="#879aac" />
          <text x="285" y="340" textAnchor="middle" fontSize="9" fill="#4f6577" fontFamily="Arial, sans-serif">
            POWER / COMMS
          </text>
          <Tube d="M400 300 C450 320 500 360 560 380" color="#2b9fbd" width={4} />
          <Tube d="M400 320 C470 350 550 370 650 392" color="#9a6db5" width={4} dashed />
          <Screw x={160} y={390} />
          <Screw x={640} y={390} />
        </g>
        <text x="400" y="490" textAnchor="middle" fontSize="10" fill="#5f7284" fontFamily="Arial, sans-serif" letterSpacing="1.5">
          REAR PANEL — CONNECTIONS
        </text>
      </g>
    );
  }

  if (view === "exterior") {
    return (
      <g>
        <Bench />
        <g filter="url(#sceneShadow)">
          <path d="M660 106 L688 90 L688 440 L660 456 Z" fill="url(#chassisSide)" />
          <rect x="150" y="96" width="510" height="356" rx="10" fill="url(#chassisFace)" stroke="#8497a9" />
          <rect x="172" y="118" width="466" height="312" rx="5" fill="#e9eff5" stroke="#b3c1cf" />
          <rect x="196" y="144" width="164" height="88" rx="4" fill="#12314d" />
          <text x="278" y="178" textAnchor="middle" fontSize="14" fill="#8fe0ef" fontFamily="Arial, sans-serif">
            ACQUITY
          </text>
          <text x="278" y="198" textAnchor="middle" fontSize="9" fill="#a8d7e4" fontFamily="Arial, sans-serif" letterSpacing="1">
            UPLC
          </text>
          <StatusLed x={222} y={216} />
          <rect x="196" y="252" width="164" height="144" rx="4" fill="#dbe5ee" stroke="#b3c1cf" />
          <text x="278" y="310" textAnchor="middle" fontSize="9" fill="#6a7f92" fontFamily="Arial, sans-serif">
            MODULE DOOR
          </text>
          <text x="278" y="326" textAnchor="middle" fontSize="8" fill="#8b9daf" fontFamily="Arial, sans-serif">
            RELEASE LATCH
          </text>
          <rect x="402" y="144" width="204" height="100" rx="4" fill="#dbe5ee" stroke="#b3c1cf" />
          <text x="504" y="190" textAnchor="middle" fontSize="10" fill="#4f6577" fontFamily="Arial, sans-serif">
            STATUS PANEL
          </text>
          <StatusLed x={578} y={160} />
          <Vent x={402} y={272} w={204} h={60} rows={5} />
          <rect x="596" y="190" width="60" height="108" rx="4" fill="#c8d4df" stroke="#94a7b8" />
          <text x="626" y="248" textAnchor="middle" fontSize="8" fill="#5f7284" fontFamily="Arial, sans-serif" transform="rotate(90 626 248)">
            AIR FILTER
          </text>
          <rect x="196" y="410" width="70" height="8" rx="3" fill="#8fa1b3" />
          <rect x="560" y="410" width="70" height="8" rx="3" fill="#8fa1b3" />
          <Screw x={190} y={128} />
          <Screw x={620} y={128} />
        </g>
        <text x="400" y="490" textAnchor="middle" fontSize="10" fill="#5f7284" fontFamily="Arial, sans-serif" letterSpacing="1.5">
          FRONT VIEW — DOOR CLOSED
        </text>
      </g>
    );
  }

  return (
    <g>
      <Bench />
      {/* Open door */}
      <g filter="url(#softShadow)">
        <path d="M130 112 L58 148 L58 420 L130 456 Z" fill="#e6edf4" stroke="#94a7b8" />
        <path d="M68 164 L118 144 L118 424 L68 404 Z" fill="#f4f8fb" stroke="#c0ccd8" />
        <rect x="80" y="190" width="24" height="80" rx="3" fill="#cbd8e3" stroke="#9fb3c4" />
        <text x="92" y="238" textAnchor="middle" fontSize="7" fill="#778b9d" fontFamily="Arial, sans-serif" transform="rotate(90 92 238)">
          WARNING
        </text>
      </g>

      <g filter="url(#sceneShadow)">
        <rect x="130" y="88" width="550" height="368" rx="10" fill="url(#chassisFace)" stroke="#8497a9" />
        <rect x="148" y="104" width="516" height="336" rx="5" fill="url(#chassisInner)" />
        <rect x="148" y="104" width="516" height="24" rx="5" fill="#0d1d2b" opacity="0.7" />
        <text x="406" y="122" textAnchor="middle" fontSize="9" fill="#7fb5c8" fontFamily="Arial, sans-serif" letterSpacing="1.2">
          FLUIDICS DECK — SERVICE ACCESS
        </text>

        {/* Degasser */}
        <g filter="url(#softShadow)">
          <rect x="168" y="146" width="112" height="104" rx="5" fill="#20384c" stroke="#4d6a7f" />
          <rect x="180" y="158" width="88" height="48" rx="3" fill="#132535" stroke="#3e5a6e" />
          {[0, 1, 2, 3].map((index) => (
            <path
              key={index}
              d={`M188 ${166 + index * 10} C206 ${158 + index * 10} 222 ${174 + index * 10} 258 ${166 + index * 10}`}
              fill="none"
              stroke="#43a6c0"
              strokeWidth="2"
              opacity="0.9"
            />
          ))}
          <text x="224" y="232" textAnchor="middle" fontSize="8" fill="#9fc4d5" fontFamily="Arial, sans-serif">
            DEGASSER
          </text>
        </g>

        {/* GPV */}
        <g filter="url(#softShadow)">
          <rect x="456" y="146" width="128" height="80" rx="5" fill="#20384c" stroke="#4d6a7f" />
          {[0, 1, 2, 3].map((index) => (
            <g key={index}>
              <circle cx={480 + index * 27} cy={174} r="9" fill="#8fa4b6" stroke="#c8d6e1" />
              <circle cx={480 + index * 27} cy={174} r="3" fill="#43a6c0" />
            </g>
          ))}
          <text x="520" y="210" textAnchor="middle" fontSize="8" fill="#9fc4d5" fontFamily="Arial, sans-serif">
            GPV / FILTERS
          </text>
        </g>

        {/* Pump head */}
        <g filter="url(#softShadow)">
          <rect x="170" y="286" width="150" height="112" rx="5" fill="#293f52" stroke="#5c778b" />
          <rect x="182" y="298" width="126" height="46" rx="3" fill="url(#metalDark)" stroke="#8fa4b6" />
          {[0, 1].map((index) => (
            <g key={index}>
              <circle cx={214 + index * 60} cy={321} r="16" fill="url(#metal)" stroke="#70879a" />
              <circle cx={214 + index * 60} cy={321} r="7" fill="#587085" />
            </g>
          ))}
          <rect x="192" y="356" width="106" height="26" rx="3" fill="#1a2d3e" stroke="#446176" />
          <text x="245" y="374" textAnchor="middle" fontSize="8" fill="#a8cedc" fontFamily="Arial, sans-serif">
            PUMP HEAD
          </text>
          <text x="245" y="392" textAnchor="middle" fontSize="7.5" fill="#7fa3b5" fontFamily="Arial, sans-serif">
            PLUNGERS / SEALS
          </text>
        </g>

        {/* Check valves */}
        <g filter="url(#softShadow)">
          <rect x="250" y="408" width="110" height="24" rx="4" fill="#1b3042" stroke="#4d6a7f" />
          {[0, 1].map((index) => (
            <g key={index}>
              <rect x={266 + index * 44} y={412} width="20" height="16" rx="5" fill="url(#metal)" stroke="#70879a" />
              <line x1={272 + index * 44} y1={412} x2={272 + index * 44} y2={428} stroke="#a9bdcb" />
            </g>
          ))}
          <text x="305" y="446" textAnchor="middle" fontSize="7.5" fill="#7fa3b5" fontFamily="Arial, sans-serif">
            CHECK VALVES
          </text>
        </g>

        {/* Seal wash */}
        <g filter="url(#softShadow)">
          <rect x="340" y="266" width="76" height="106" rx="5" fill="#2d465b" stroke="#5c778b" />
          <rect x="354" y="280" width="48" height="34" rx="4" fill="url(#metal)" stroke="#8fa4b6" />
          <rect x="362" y="322" width="32" height="38" rx="10" fill="#182b3b" stroke="#4d6a7f" />
          <text x="378" y="389" textAnchor="middle" fontSize="7.5" fill="#9fc4d5" fontFamily="Arial, sans-serif">
            SEAL WASH
          </text>
        </g>

        {/* Mixer */}
        <g filter="url(#softShadow)">
          <rect x="432" y="246" width="102" height="92" rx="5" fill="#20384c" stroke="#4d6a7f" />
          <path
            d="M450 270 C482 258 486 294 458 296 C432 298 450 322 482 314"
            fill="none"
            stroke="#43a6c0"
            strokeWidth="5"
            strokeLinecap="round"
          />
          <rect x="448" y="320" width="70" height="8" rx="3" fill="#8fa4b6" />
          <text x="483" y="356" textAnchor="middle" fontSize="7.5" fill="#9fc4d5" fontFamily="Arial, sans-serif">
            MIXER
          </text>
        </g>

        {/* i2V */}
        <g filter="url(#softShadow)">
          <rect x="556" y="298" width="86" height="76" rx="5" fill="#293f52" stroke="#5c778b" />
          <circle cx="599" cy="326" r="17" fill="url(#metal)" stroke="#70879a" />
          <circle cx="599" cy="326" r="6" fill="#587085" />
          <rect x="570" y="350" width="58" height="10" rx="3" fill="#1a2d3e" stroke="#446176" />
          <text x="599" y="392" textAnchor="middle" fontSize="7.5" fill="#9fc4d5" fontFamily="Arial, sans-serif">
            i2V VALVE
          </text>
        </g>

        {/* Tubes */}
        <Tube d="M280 250 C306 260 320 280 340 300" color="#2b9fbd" width={3} />
        <Tube d="M456 226 C432 240 414 250 396 272" color="#7c9f37" width={3} />
        <Tube d="M416 318 C440 322 466 318 470 300" color="#c9852f" width={3} />
        <Tube d="M520 338 C536 342 552 340 560 330" color="#9a6db5" width={3} />
        <Tube d="M320 398 C356 410 406 414 456 408" color="#2b9fbd" width={3} dashed />
        <Tube d="M642 270 C650 290 646 320 630 338" color="#8fa4b6" width={3} />

        <Screw x={166} y={112} />
        <Screw x={648} y={112} />
      </g>

      <text x="400" y="490" textAnchor="middle" fontSize="10" fill="#5f7284" fontFamily="Arial, sans-serif" letterSpacing="1.5">
        FRONT VIEW — DOOR OPEN
      </text>
    </g>
  );
}

function SamplerScene({ view }: { view: string }) {
  if (view === "exterior") {
    return (
      <g>
        <Bench />
        <g filter="url(#sceneShadow)">
          <path d="M662 108 L690 92 L690 438 L662 454 Z" fill="url(#chassisSide)" />
          <rect x="142" y="98" width="520" height="354" rx="10" fill="url(#chassisFace)" stroke="#8497a9" />
          <rect x="164" y="120" width="476" height="310" rx="5" fill="#e9eff5" stroke="#b3c1cf" />
          <rect x="188" y="146" width="160" height="80" rx="4" fill="#12314d" />
          <text x="268" y="180" textAnchor="middle" fontSize="13" fill="#8fe0ef" fontFamily="Arial, sans-serif">
            ACQUITY
          </text>
          <text x="268" y="199" textAnchor="middle" fontSize="8.5" fill="#a8d7e4" fontFamily="Arial, sans-serif">
            SAMPLE MANAGER
          </text>
          <StatusLed x={214} y={214} />
          <rect x="188" y="250" width="276" height="152" rx="4" fill="url(#glass)" stroke="#9bb6c8" />
          <text x="326" y="330" textAnchor="middle" fontSize="9" fill="#5f7284" fontFamily="Arial, sans-serif">
            SAMPLE COMPARTMENT
          </text>
          <rect x="484" y="146" width="128" height="256" rx="4" fill="#dbe5ee" stroke="#b3c1cf" />
          <Vent x={500} y={172} w={96} h={60} rows={4} />
          <text x="548" y="260" textAnchor="middle" fontSize="8" fill="#6a7f92" fontFamily="Arial, sans-serif">
            NEEDLE WASH
          </text>
          <text x="548" y="276" textAnchor="middle" fontSize="8" fill="#6a7f92" fontFamily="Arial, sans-serif">
            ACCESS
          </text>
          <Screw x={180} y={130} />
          <Screw x={624} y={130} />
        </g>
        <text x="400" y="490" textAnchor="middle" fontSize="10" fill="#5f7284" fontFamily="Arial, sans-serif" letterSpacing="1.5">
          FRONT VIEW — DOOR CLOSED
        </text>
      </g>
    );
  }

  return (
    <g>
      <Bench />
      <g filter="url(#softShadow)">
        <path d="M128 118 L58 152 L58 418 L128 452 Z" fill="#e6edf4" stroke="#94a7b8" />
        <path d="M68 168 L116 148 L116 422 L68 402 Z" fill="#f4f8fb" stroke="#c0ccd8" />
      </g>
      <g filter="url(#sceneShadow)">
        <rect x="128" y="92" width="556" height="364" rx="10" fill="url(#chassisFace)" stroke="#8497a9" />
        <rect x="146" y="108" width="522" height="332" rx="5" fill="#243b4e" />
        <rect x="146" y="108" width="522" height="24" rx="5" fill="#0d1d2b" opacity="0.65" />
        <text x="407" y="126" textAnchor="middle" fontSize="9" fill="#7fb5c8" fontFamily="Arial, sans-serif" letterSpacing="1.2">
          SAMPLE MANAGER — FLOW-THROUGH NEEDLE
        </text>

        {/* Sample compartment */}
        <g filter="url(#softShadow)">
          <rect x="164" y="254" width="178" height="164" rx="5" fill="#182b3b" stroke="#4d6a7f" />
          <rect x="176" y="266" width="154" height="126" rx="3" fill="#e8f1f7" stroke="#9bb6c8" />
          {[0, 1, 2].map((row) => (
            <g key={row}>
              {[0, 1, 2, 3, 4, 5].map((col) => (
                <circle
                  key={col}
                  cx={190 + col * 24}
                  cy={286 + row * 32}
                  r="6"
                  fill="#c7dfe9"
                  stroke="#8fb1c3"
                  strokeWidth="0.7"
                />
              ))}
            </g>
          ))}
          <text x="253" y="410" textAnchor="middle" fontSize="8" fill="#9fc4d5" fontFamily="Arial, sans-serif">
            SAMPLE COMPARTMENT
          </text>
        </g>

        {/* Needle and seat */}
        <g filter="url(#softShadow)">
          <rect x="254" y="144" width="38" height="18" rx="3" fill="#8fa4b6" stroke="#5c778b" />
          <rect x="268" y="162" width="10" height="70" rx="4" fill="url(#metal)" stroke="#70879a" />
          <path d="M269 232 L277 232 L273 242 Z" fill="#c9d6e0" stroke="#70879a" />
          <text x="273" y="137" textAnchor="middle" fontSize="7.5" fill="#9fc4d5" fontFamily="Arial, sans-serif">
            NEEDLE
          </text>
          <rect x="252" y="252" width="42" height="18" rx="4" fill="#293f52" stroke="#5c778b" />
          <circle cx="273" cy="261" r="4" fill="#43a6c0" />
          <text x="273" y="285" textAnchor="middle" fontSize="7.5" fill="#9fc4d5" fontFamily="Arial, sans-serif">
            SEAT PORT
          </text>
        </g>

        {/* Injection valve */}
        <g filter="url(#softShadow)">
          <rect x="456" y="164" width="92" height="82" rx="5" fill="#293f52" stroke="#5c778b" />
          <circle cx="502" cy="198" r="20" fill="url(#metal)" stroke="#70879a" />
          <circle cx="502" cy="198" r="7" fill="#587085" />
          <text x="502" y="266" textAnchor="middle" fontSize="7.5" fill="#9fc4d5" fontFamily="Arial, sans-serif">
            INJECTION VALVE
          </text>
        </g>

        {/* Syringe */}
        <g filter="url(#softShadow)">
          <rect x="612" y="170" width="34" height="118" rx="6" fill="url(#glass)" stroke="#8fa4b6" />
          <rect x="622" y="158" width="14" height="16" rx="3" fill="#8fa4b6" stroke="#5c778b" />
          <rect x="621" y="238" width="16" height="46" rx="3" fill="#c9d6e0" stroke="#70879a" />
          <text x="629" y="310" textAnchor="middle" fontSize="7.5" fill="#9fc4d5" fontFamily="Arial, sans-serif">
            SYRINGE
          </text>
        </g>

        {/* Wash station */}
        <g filter="url(#softShadow)">
          <rect x="368" y="298" width="84" height="58" rx="5" fill="#20384c" stroke="#4d6a7f" />
          <circle cx="392" cy="322" r="8" fill="url(#metal)" stroke="#70879a" />
          <circle cx="428" cy="322" r="8" fill="url(#metal)" stroke="#70879a" />
          <rect x="382" y="338" width="56" height="8" rx="3" fill="#1a2d3e" stroke="#446176" />
          <text x="410" y="374" textAnchor="middle" fontSize="7.5" fill="#9fc4d5" fontFamily="Arial, sans-serif">
            NEEDLE WASH
          </text>
        </g>

        {/* Loop and tubes */}
        <Tube d="M273 270 C300 300 340 300 368 310" color="#2b9fbd" width={3} />
        <Tube d="M548 198 C576 208 594 220 612 228" color="#7c9f37" width={3} />
        <Tube d="M629 288 C610 306 586 314 548 318" color="#c9852f" width={3} />
        <Tube d="M452 330 C482 342 520 352 558 360" color="#9a6db5" width={3} dashed />
        <Tube d="M548 246 C570 260 588 296 600 322" color="#2b9fbd" width={2.5} />
        <path
          d="M560 190 C590 172 610 186 604 208 C598 230 570 226 566 208 C562 192 578 184 594 188"
          fill="none"
          stroke="#c9852f"
          strokeWidth="4"
          strokeLinecap="round"
          opacity="0.9"
        />

        <Screw x={162} y={116} />
        <Screw x={650} y={116} />
      </g>
      <text x="400" y="490" textAnchor="middle" fontSize="10" fill="#5f7284" fontFamily="Arial, sans-serif" letterSpacing="1.5">
        FRONT VIEW — DOOR OPEN
      </text>
    </g>
  );
}

function DetectorScene({ view }: { view: string }) {
  if (view === "rear") {
    return (
      <g>
        <Bench />
        <g filter="url(#sceneShadow)">
          <rect x="130" y="82" width="540" height="368" rx="10" fill="url(#chassisFace)" stroke="#8497a9" />
          <rect x="160" y="112" width="480" height="300" rx="5" fill="#dde5ec" stroke="#a9b8c6" />
          <rect x="200" y="142" width="150" height="96" rx="4" fill="#bdcbd8" stroke="#8fa2b4" />
          <text x="275" y="194" textAnchor="middle" fontSize="9" fill="#5f7284" fontFamily="Arial, sans-serif">
            IEEE / ETHERNET
          </text>
          <rect x="386" y="142" width="120" height="96" rx="4" fill="#bdcbd8" stroke="#8fa2b4" />
          <text x="446" y="194" textAnchor="middle" fontSize="9" fill="#5f7284" fontFamily="Arial, sans-serif">
            ANALOG OUT
          </text>
          <circle cx="590" cy="190" r="30" fill="#93a7b9" stroke="#6d8195" />
          <circle cx="590" cy="190" r="19" fill="#c8d5e0" stroke="#879aac" />
          <rect x="210" y="300" width="110" height="62" rx="4" fill="#b6c5d3" stroke="#879aac" />
          <text x="265" y="336" textAnchor="middle" fontSize="8" fill="#5f7284" fontFamily="Arial, sans-serif">
            POWER
          </text>
          <Tube d="M386 280 C430 310 500 338 570 356" color="#2b9fbd" width={4} />
          <Tube d="M446 280 C500 320 560 350 636 372" color="#9a6db5" width={4} dashed />
          <rect x="540" y="300" width="66" height="62" rx="4" fill="#c8d4df" stroke="#94a7b8" />
          <circle cx="573" cy="330" r="18" fill="#a8bdcd" stroke="#7f94a7" />
          <Screw x={160} y={390} />
          <Screw x={640} y={390} />
        </g>
        <text x="400" y="490" textAnchor="middle" fontSize="10" fill="#5f7284" fontFamily="Arial, sans-serif" letterSpacing="1.5">
          REAR PANEL — CONNECTIONS
        </text>
      </g>
    );
  }

  if (view === "exterior") {
    return (
      <g>
        <Bench />
        <g filter="url(#sceneShadow)">
          <path d="M662 110 L690 94 L690 438 L662 454 Z" fill="url(#chassisSide)" />
          <rect x="144" y="98" width="518" height="352" rx="10" fill="url(#chassisFace)" stroke="#8497a9" />
          <rect x="166" y="120" width="474" height="308" rx="5" fill="#e9eff5" stroke="#b3c1cf" />
          <rect x="188" y="144" width="170" height="76" rx="4" fill="#12314d" />
          <text x="273" y="174" textAnchor="middle" fontSize="13" fill="#8fe0ef" fontFamily="Arial, sans-serif">
            2998
          </text>
          <text x="273" y="194" textAnchor="middle" fontSize="8" fill="#a8d7e4" fontFamily="Arial, sans-serif">
            PDA DETECTOR
          </text>
          <StatusLed x={214} y={208} />
          <rect x="188" y="246" width="250" height="154" rx="4" fill="url(#glass)" stroke="#9bb6c8" />
          <text x="313" y="330" textAnchor="middle" fontSize="9" fill="#5f7284" fontFamily="Arial, sans-serif">
            OPTICAL BENCH ACCESS
          </text>
          <rect x="462" y="144" width="150" height="256" rx="4" fill="#dbe5ee" stroke="#b3c1cf" />
          <Vent x={480} y={168} w={114} h={52} rows={4} />
          <text x="537" y="260" textAnchor="middle" fontSize="8" fill="#6a7f92" fontFamily="Arial, sans-serif">
            LAMP / FLOW CELL
          </text>
          <text x="537" y="276" textAnchor="middle" fontSize="8" fill="#6a7f92" fontFamily="Arial, sans-serif">
            SERVICE PANEL
          </text>
          <Screw x={182} y={132} />
          <Screw x={624} y={132} />
        </g>
        <text x="400" y="490" textAnchor="middle" fontSize="10" fill="#5f7284" fontFamily="Arial, sans-serif" letterSpacing="1.5">
          FRONT VIEW — COVERS INSTALLED
        </text>
      </g>
    );
  }

  return (
    <g>
      <Bench />
      <g filter="url(#sceneShadow)">
        <rect x="118" y="88" width="572" height="366" rx="10" fill="url(#chassisFace)" stroke="#8497a9" />
        <rect x="138" y="106" width="532" height="330" rx="5" fill="#1b3042" />
        <rect x="138" y="106" width="532" height="24" rx="5" fill="#0d1d2b" opacity="0.6" />
        <text x="404" y="124" textAnchor="middle" fontSize="9" fill="#7fb5c8" fontFamily="Arial, sans-serif" letterSpacing="1.2">
          OPTICAL BENCH — LAMP COVER REMOVED
        </text>

        {/* Optical bench */}
        <rect x="154" y="238" width="500" height="180" rx="5" fill="#102331" stroke="#3e5a6e" />

        {/* Lamp */}
        <g filter="url(#softShadow)">
          <rect x="196" y="216" width="98" height="110" rx="56" fill="url(#metalDark)" stroke="#5c778b" transform="rotate(-90 245 271)" />
          <rect x="212" y="246" width="80" height="50" rx="8" fill="#263d4f" stroke="#5c778b" />
          <rect x="224" y="254" width="56" height="34" rx="10" fill="url(#lampGlass)" stroke="#b8802b" />
          <path d="M240 284 C252 258 268 284 280 258" fill="none" stroke="#fff6cc" strokeWidth="2" />
          <path d="M294 270 C326 278 342 296 352 316" fill="none" stroke="#f3d487" strokeWidth="5" strokeLinecap="round" opacity="0.75" />
          <text x="245" y="352" textAnchor="middle" fontSize="8" fill="#9fc4d5" fontFamily="Arial, sans-serif">
            DEUTERIUM LAMP
          </text>
        </g>

        {/* Flow cell */}
        <g filter="url(#softShadow)">
          <rect x="330" y="300" width="74" height="64" rx="5" fill="#293f52" stroke="#5c778b" />
          <rect x="344" y="312" width="46" height="26" rx="3" fill="url(#glass)" stroke="#9bb6c8" />
          <Tube d="M352 386 L352 364" color="#2b9fbd" width={4} />
          <Tube d="M382 364 L382 390" color="#2b9fbd" width={4} />
          <text x="367" y="402" textAnchor="middle" fontSize="7.5" fill="#9fc4d5" fontFamily="Arial, sans-serif">
            FLOW CELL
          </text>
        </g>

        {/* Optics */}
        <g filter="url(#softShadow)">
          <circle cx="512" cy="226" r="38" fill="#263d4f" stroke="#5c778b" />
          <circle cx="512" cy="226" r="27" fill="url(#metal)" stroke="#8fa4b6" />
          {Array.from({ length: 12 }).map((_, index) => (
            <line
              key={index}
              x1="512"
              y1="199"
              x2="512"
              y2="207"
              stroke="#899daf"
              strokeWidth="2"
              transform={`rotate(${index * 30} 512 226)`}
            />
          ))}
          <text x="512" y="286" textAnchor="middle" fontSize="7.5" fill="#9fc4d5" fontFamily="Arial, sans-serif">
            GRATING / MIRROR
          </text>
        </g>

        {/* Shutter */}
        <g filter="url(#softShadow)">
          <rect x="408" y="160" width="48" height="36" rx="4" fill="#293f52" stroke="#5c778b" />
          <circle cx="432" cy="178" r="10" fill="#8fa4b6" stroke="#c8d6e1" />
          <path d="M432 178 L440 170" stroke="#293f52" strokeWidth="2" />
          <text x="432" y="148" textAnchor="middle" fontSize="7" fill="#9fc4d5" fontFamily="Arial, sans-serif">
            SHUTTER
          </text>
        </g>

        {/* Beam path */}
        <path d="M296 272 L330 320 L512 226" fill="none" stroke="#43c9e6" strokeWidth="1.6" strokeDasharray="4 5" opacity="0.85" />

        {/* Cable and drain */}
        <g filter="url(#softShadow)">
          <rect x="596" y="300" width="66" height="68" rx="5" fill="#24394b" stroke="#4d6a7f" />
          <path d="M608 316 C626 308 646 316 650 336 C654 356 630 366 612 356" fill="none" stroke="#8fa4b6" strokeWidth="5" />
          <text x="629" y="386" textAnchor="middle" fontSize="7" fill="#9fc4d5" fontFamily="Arial, sans-serif">
            CABLE
          </text>
        </g>
        <g filter="url(#softShadow)">
          <path d="M638 412 L684 412 L676 444 L646 444 Z" fill="#8fa4b6" stroke="#5c778b" />
          <text x="661" y="462" textAnchor="middle" fontSize="7" fill="#9fc4d5" fontFamily="Arial, sans-serif">
            DRAIN
          </text>
        </g>
        <Screw x={152} y={116} />
        <Screw x={654} y={116} />
      </g>
      <text x="400" y="490" textAnchor="middle" fontSize="10" fill="#5f7284" fontFamily="Arial, sans-serif" letterSpacing="1.5">
        FRONT VIEW — LAMP COVER REMOVED
      </text>
    </g>
  );
}

function PumpScene({ view }: { view: string }) {
  if (view === "exterior") {
    return (
      <g>
        <Bench />
        <g filter="url(#sceneShadow)">
          <path d="M658 108 L686 92 L686 438 L658 454 Z" fill="url(#chassisSide)" />
          <rect x="140" y="98" width="518" height="352" rx="10" fill="url(#chassisFace)" stroke="#8497a9" />
          <rect x="162" y="120" width="474" height="308" rx="5" fill="#e9eff5" stroke="#b3c1cf" />
          <rect x="184" y="144" width="160" height="84" rx="4" fill="#12314d" />
          <text x="264" y="178" textAnchor="middle" fontSize="13" fill="#8fe0ef" fontFamily="Arial, sans-serif">
            1525
          </text>
          <text x="264" y="198" textAnchor="middle" fontSize="8" fill="#a8d7e4" fontFamily="Arial, sans-serif">
            BINARY HPLC PUMP
          </text>
          <StatusLed x={210} y={216} />
          <rect x="184" y="252" width="270" height="148" rx="4" fill="#dbe5ee" stroke="#b3c1cf" />
          <Vent x={204} y={272} w={230} h={74} rows={5} />
          <text x="319" y="378" textAnchor="middle" fontSize="8.5" fill="#6a7f92" fontFamily="Arial, sans-serif">
            SOLVENT DELIVERY COMPARTMENT
          </text>
          <rect x="470" y="144" width="142" height="256" rx="4" fill="#dbe5ee" stroke="#b3c1cf" />
          <text x="541" y="270" textAnchor="middle" fontSize="8" fill="#6a7f92" fontFamily="Arial, sans-serif">
            PURGE / PRIME
          </text>
          <Screw x={176} y={132} />
          <Screw x={622} y={132} />
        </g>
        <text x="400" y="490" textAnchor="middle" fontSize="10" fill="#5f7284" fontFamily="Arial, sans-serif" letterSpacing="1.5">
          FRONT VIEW — COVER INSTALLED
        </text>
      </g>
    );
  }

  return (
    <g>
      <Bench />
      <g filter="url(#sceneShadow)">
        <rect x="122" y="86" width="564" height="370" rx="10" fill="url(#chassisFace)" stroke="#8497a9" />
        <rect x="142" y="104" width="524" height="334" rx="5" fill="#1b3042" />
        <rect x="142" y="104" width="524" height="24" rx="5" fill="#0d1d2b" opacity="0.6" />
        <text x="404" y="122" textAnchor="middle" fontSize="9" fill="#7fb5c8" fontFamily="Arial, sans-serif" letterSpacing="1.2">
          SOLVENT DELIVERY — COVER REMOVED
        </text>

        {/* Pump heads */}
        <g filter="url(#softShadow)">
          <rect x="244" y="238" width="164" height="130" rx="6" fill="#293f52" stroke="#5c778b" />
          <rect x="254" y="248" width="144" height="52" rx="4" fill="url(#metalDark)" stroke="#8fa4b6" />
          {[0, 1].map((index) => (
            <g key={index}>
              <circle cx={290 + index * 66} cy={274} r="20" fill="url(#metal)" stroke="#70879a" />
              <circle cx={290 + index * 66} cy={274} r="9" fill="#587085" />
            </g>
          ))}
          <rect x="264" y="314" width="124" height="32" rx="4" fill="#1a2d3e" stroke="#446176" />
          <text x="326" y="334" textAnchor="middle" fontSize="8" fill="#a8cedc" fontFamily="Arial, sans-serif">
            PUMP HEADS A / B
          </text>
        </g>

        {/* Check valves */}
        <g filter="url(#softShadow)">
          <rect x="272" y="388" width="112" height="30" rx="4" fill="#102331" stroke="#4d6a7f" />
          {[0, 1].map((index) => (
            <g key={index}>
              <rect x={288 + index * 46} y={393} width="20" height="20" rx="6" fill="url(#metal)" stroke="#70879a" />
              <line x1={294 + index * 46} y1={393} x2={294 + index * 46} y2={413} stroke="#a9bdcb" />
            </g>
          ))}
          <text x="328" y="436" textAnchor="middle" fontSize="7.5" fill="#9fc4d5" fontFamily="Arial, sans-serif">
            CHECK VALVES
          </text>
        </g>

        {/* Seals */}
        <g filter="url(#softShadow)">
          <rect x="168" y="300" width="62" height="98" rx="5" fill="#293f52" stroke="#5c778b" />
          {[0, 1, 2].map((index) => (
            <circle key={index} cx="199" cy={322 + index * 24} r="8" fill="none" stroke="#8fa4b6" strokeWidth="3" />
          ))}
          <text x="199" y="418" textAnchor="middle" fontSize="7" fill="#9fc4d5" fontFamily="Arial, sans-serif">
            SEALS
          </text>
        </g>

        {/* Purge valve */}
        <g filter="url(#softShadow)">
          <rect x="484" y="286" width="78" height="72" rx="5" fill="#293f52" stroke="#5c778b" />
          <circle cx="523" cy="316" r="17" fill="url(#metal)" stroke="#70879a" />
          <path d="M523 304 L523 328 M511 316 L535 316" stroke="#587085" strokeWidth="3" />
          <text x="523" y="376" textAnchor="middle" fontSize="7.5" fill="#9fc4d5" fontFamily="Arial, sans-serif">
            PURGE VALVE
          </text>
        </g>

        {/* Solvent filters */}
        <g filter="url(#softShadow)">
          <rect x="546" y="144" width="86" height="82" rx="5" fill="#20384c" stroke="#4d6a7f" />
          {[0, 1].map((index) => (
            <g key={index}>
              <rect x={560 + index * 34} y={158} width="18" height="38" rx="4" fill="url(#glass)" stroke="#8fa4b6" />
              <rect x={558 + index * 34} y={196} width="22" height="8" rx="3" fill="#8fa4b6" />
            </g>
          ))}
          <text x="589" y="242" textAnchor="middle" fontSize="7" fill="#9fc4d5" fontFamily="Arial, sans-serif">
            SOLVENT FILTERS
          </text>
        </g>

        <Tube d="M408 292 C440 296 466 302 484 310" color="#2b9fbd" width={3} />
        <Tube d="M562 240 C548 260 536 276 524 286" color="#7c9f37" width={3} />
        <Tube d="M328 420 C400 438 520 436 610 420" color="#c9852f" width={3} dashed />
        <Tube d="M562 316 C590 330 620 350 646 374" color="#2b9fbd" width={3} />
        <Screw x={158} y={112} />
        <Screw x={650} y={112} />
      </g>
      <text x="400" y="490" textAnchor="middle" fontSize="10" fill="#5f7284" fontFamily="Arial, sans-serif" letterSpacing="1.5">
        FRONT VIEW — COVER REMOVED
      </text>
    </g>
  );
}

function AllianceScene({ view }: { view: string }) {
  if (view === "exterior") {
    return (
      <g>
        <Bench />
        <g filter="url(#sceneShadow)">
          <path d="M672 106 L694 92 L694 440 L672 454 Z" fill="url(#chassisSide)" />
          <rect x="238" y="70" width="436" height="382" rx="10" fill="url(#chassisFace)" stroke="#8497a9" />
          <rect x="258" y="90" width="396" height="342" rx="5" fill="#e9eff5" stroke="#b3c1cf" />
          <rect x="282" y="112" width="160" height="70" rx="4" fill="#12314d" />
          <text x="362" y="142" textAnchor="middle" fontSize="12" fill="#8fe0ef" fontFamily="Arial, sans-serif">
            ALLIANCE
          </text>
          <text x="362" y="160" textAnchor="middle" fontSize="8" fill="#a8d7e4" fontFamily="Arial, sans-serif">
            2695 SEPARATIONS MODULE
          </text>
          <StatusLed x={308} y={196} />
          <rect x="282" y="214" width="160" height="92" rx="4" fill="url(#glass)" stroke="#9bb6c8" />
          <text x="362" y="266" textAnchor="middle" fontSize="8" fill="#5f7284" fontFamily="Arial, sans-serif">
            SAMPLE COMPARTMENT
          </text>
          <rect x="282" y="320" width="160" height="88" rx="4" fill="#dbe5ee" stroke="#b3c1cf" />
          <text x="362" y="370" textAnchor="middle" fontSize="8" fill="#5f7284" fontFamily="Arial, sans-serif">
            SOLVENT COMPARTMENT
          </text>
          <rect x="466" y="112" width="164" height="296" rx="4" fill="#dbe5ee" stroke="#b3c1cf" />
          <rect x="488" y="134" width="120" height="42" rx="3" fill="#c3d0dc" stroke="#94a7b8" />
          <text x="548" y="160" textAnchor="middle" fontSize="8" fill="#5f7284" fontFamily="Arial, sans-serif">
            KEYPAD / DISPLAY
          </text>
          <Vent x={488} y={196} w={120} h={74} rows={4} />
          <Screw x={274} y={102} />
          <Screw x={638} y={102} />
        </g>
        <text x="400" y="490" textAnchor="middle" fontSize="10" fill="#5f7284" fontFamily="Arial, sans-serif" letterSpacing="1.5">
          FRONT VIEW — DOORS CLOSED
        </text>
      </g>
    );
  }

  return (
    <g>
      <Bench />
      <g filter="url(#softShadow)">
        <path d="M214 96 L152 130 L152 420 L214 452 Z" fill="#e6edf4" stroke="#94a7b8" />
        <path d="M160 144 L204 124 L204 424 L160 404 Z" fill="#f4f8fb" stroke="#c0ccd8" />
      </g>
      <g filter="url(#sceneShadow)">
        <rect x="214" y="64" width="470" height="392" rx="10" fill="url(#chassisFace)" stroke="#8497a9" />
        <rect x="232" y="82" width="436" height="358" rx="5" fill="#243b4e" />
        <rect x="232" y="82" width="436" height="24" rx="5" fill="#0d1d2b" opacity="0.65" />
        <text x="450" y="100" textAnchor="middle" fontSize="9" fill="#7fb5c8" fontFamily="Arial, sans-serif" letterSpacing="1.2">
          SEPARATIONS MODULE — SAMPLE / PUMP ACCESS
        </text>

        {/* Syringe */}
        <g filter="url(#softShadow)">
          <rect x="446" y="118" width="34" height="112" rx="6" fill="url(#glass)" stroke="#8fa4b6" />
          <rect x="456" y="106" width="14" height="16" rx="3" fill="#8fa4b6" stroke="#5c778b" />
          <rect x="455" y="190" width="16" height="34" rx="3" fill="#c9d6e0" stroke="#70879a" />
          <text x="463" y="250" textAnchor="middle" fontSize="7.5" fill="#9fc4d5" fontFamily="Arial, sans-serif">
            SYRINGE
          </text>
        </g>

        {/* Injection valve */}
        <g filter="url(#softShadow)">
          <rect x="550" y="134" width="94" height="78" rx="5" fill="#293f52" stroke="#5c778b" />
          <circle cx="597" cy="166" r="19" fill="url(#metal)" stroke="#70879a" />
          <circle cx="597" cy="166" r="7" fill="#587085" />
          <text x="597" y="232" textAnchor="middle" fontSize="7.5" fill="#9fc4d5" fontFamily="Arial, sans-serif">
            INJECTION VALVE
          </text>
        </g>

        {/* Needle / carriage */}
        <g filter="url(#softShadow)">
          <rect x="292" y="164" width="86" height="18" rx="4" fill="#8fa4b6" stroke="#5c778b" />
          <rect x="318" y="182" width="10" height="62" rx="4" fill="url(#metal)" stroke="#70879a" />
          <path d="M319 244 L327 244 L323 254 Z" fill="#c9d6e0" stroke="#70879a" />
          <text x="335" y="160" textAnchor="middle" fontSize="7.5" fill="#9fc4d5" fontFamily="Arial, sans-serif">
            NEEDLE
          </text>
          <rect x="270" y="270" width="126" height="58" rx="5" fill="#20384c" stroke="#4d6a7f" />
          <rect x="284" y="282" width="98" height="18" rx="3" fill="#8fa4b6" stroke="#5c778b" />
          <circle cx="306" cy="312" r="7" fill="#587085" />
          <circle cx="360" cy="312" r="7" fill="#587085" />
          <text x="333" y="348" textAnchor="middle" fontSize="7.5" fill="#9fc4d5" fontFamily="Arial, sans-serif">
            CARRIAGE
          </text>
        </g>

        {/* Pump heads */}
        <g filter="url(#softShadow)">
          <rect x="388" y="306" width="132" height="90" rx="5" fill="#293f52" stroke="#5c778b" />
          {[0, 1].map((index) => (
            <g key={index}>
              <circle cx={420 + index * 68} cy="338" r="17" fill="url(#metal)" stroke="#70879a" />
              <circle cx={420 + index * 68} cy="338" r="7" fill="#587085" />
            </g>
          ))}
          <rect x="404" y="364" width="100" height="18" rx="3" fill="#1a2d3e" stroke="#446176" />
          <text x="454" y="398" textAnchor="middle" fontSize="7.5" fill="#9fc4d5" fontFamily="Arial, sans-serif">
            PUMP HEADS
          </text>
        </g>

        {/* Check valves */}
        <g filter="url(#softShadow)">
          <rect x="516" y="382" width="94" height="26" rx="4" fill="#102331" stroke="#4d6a7f" />
          {[0, 1].map((index) => (
            <circle key={index} cx={540 + index * 40} cy={395} r="7" fill="url(#metal)" stroke="#70879a" />
          ))}
          <text x="563" y="422" textAnchor="middle" fontSize="7" fill="#9fc4d5" fontFamily="Arial, sans-serif">
            CHECK VALVES
          </text>
        </g>

        {/* Seals */}
        <g filter="url(#softShadow)">
          <rect x="618" y="294" width="42" height="86" rx="4" fill="#293f52" stroke="#5c778b" />
          {[0, 1, 2].map((index) => (
            <circle key={index} cx="639" cy={314 + index * 22} r="7" fill="none" stroke="#8fa4b6" strokeWidth="3" />
          ))}
          <text x="639" y="394" textAnchor="middle" fontSize="7" fill="#9fc4d5" fontFamily="Arial, sans-serif">
            SEALS
          </text>
        </g>

        {/* PM kit */}
        <g filter="url(#softShadow)">
          <rect x="156" y="340" width="86" height="82" rx="5" fill="#1f4a5e" stroke="#437085" />
          <rect x="168" y="352" width="62" height="10" rx="3" fill="#7fb5c8" />
          <text x="199" y="386" textAnchor="middle" fontSize="9" fill="#c9e9f2" fontFamily="Arial, sans-serif">
            PM KIT
          </text>
          <text x="199" y="404" textAnchor="middle" fontSize="7" fill="#9fc4d5" fontFamily="Arial, sans-serif">
            SERVICE PARTS
          </text>
        </g>

        <Tube d="M463 230 C490 254 530 270 560 290" color="#2b9fbd" width={3} />
        <Tube d="M550 212 C520 220 498 230 480 248" color="#7c9f37" width={3} />
        <Tube d="M520 348 C540 360 556 372 566 382" color="#c9852f" width={3} />
        <Tube d="M396 390 C430 408 470 414 516 406" color="#9a6db5" width={3} dashed />
        <Tube d="M242 380 C260 370 272 358 280 344" color="#2b9fbd" width={3} />
        <Screw x={246} y={92} />
        <Screw x={654} y={92} />
      </g>
      <text x="400" y="490" textAnchor="middle" fontSize="10" fill="#5f7284" fontFamily="Arial, sans-serif" letterSpacing="1.5">
        FRONT VIEW — DOORS OPEN
      </text>
    </g>
  );
}

function MassSpecScene({ view }: { view: string }) {
  if (view === "exterior") {
    return (
      <g>
        <Bench />
        <g filter="url(#sceneShadow)">
          <path d="M670 178 L696 162 L696 438 L670 454 Z" fill="url(#chassisSide)" />
          <rect x="146" y="166" width="524" height="286" rx="10" fill="url(#chassisFace)" stroke="#8497a9" />
          <rect x="168" y="188" width="480" height="242" rx="5" fill="#e9eff5" stroke="#b3c1cf" />
          <rect x="192" y="212" width="156" height="80" rx="4" fill="#12314d" />
          <text x="270" y="244" textAnchor="middle" fontSize="13" fill="#8fe0ef" fontFamily="Arial, sans-serif">
            SQ
          </text>
          <text x="270" y="264" textAnchor="middle" fontSize="8" fill="#a8d7e4" fontFamily="Arial, sans-serif">
            DETECTOR 2
          </text>
          <StatusLed x={218} y={280} />
          <rect x="192" y="316" width="220" height="92" rx="4" fill="#dbe5ee" stroke="#b3c1cf" />
          <text x="302" y="368" textAnchor="middle" fontSize="8.5" fill="#6a7f92" fontFamily="Arial, sans-serif">
            SOURCE ENCLOSURE
          </text>
          <rect x="438" y="212" width="188" height="196" rx="4" fill="#dbe5ee" stroke="#b3c1cf" />
          <Vent x={458} y={234} w={148} h={82} rows={5} />
          <text x="532" y="358" textAnchor="middle" fontSize="8" fill="#6a7f92" fontFamily="Arial, sans-serif">
            VACUUM / ELECTRONICS
          </text>
          <Screw x={184} y={200} />
          <Screw x={632} y={200} />
        </g>
        <text x="400" y="490" textAnchor="middle" fontSize="10" fill="#5f7284" fontFamily="Arial, sans-serif" letterSpacing="1.5">
          FRONT VIEW — SOURCE CLOSED
        </text>
      </g>
    );
  }

  return (
    <g>
      <Bench />
      <g filter="url(#sceneShadow)">
        <rect x="120" y="150" width="560" height="306" rx="10" fill="url(#chassisFace)" stroke="#8497a9" />
        <rect x="138" y="166" width="524" height="274" rx="5" fill="#1b3042" />
        <rect x="138" y="166" width="524" height="24" rx="5" fill="#0d1d2b" opacity="0.6" />
        <text x="400" y="184" textAnchor="middle" fontSize="9" fill="#7fb5c8" fontFamily="Arial, sans-serif" letterSpacing="1.2">
          ION SOURCE — SOURCE ENCLOSURE OPEN
        </text>

        {/* Probe */}
        <g filter="url(#softShadow)">
          <rect x="212" y="138" width="66" height="18" rx="5" fill="#8fa4b6" stroke="#5c778b" transform="rotate(18 245 147)" />
          <path d="M236 154 L286 208" stroke="url(#metal)" strokeWidth="9" strokeLinecap="round" />
          <path d="M284 206 L298 220" stroke="#c9d6e0" strokeWidth="3" strokeLinecap="round" />
          <text x="248" y="128" textAnchor="middle" fontSize="7.5" fill="#5f7284" fontFamily="Arial, sans-serif">
            ESI PROBE
          </text>
        </g>

        {/* Sample cone */}
        <g filter="url(#softShadow)">
          <path d="M322 240 L354 240 L346 272 L330 272 Z" fill="url(#metal)" stroke="#70879a" />
          <ellipse cx="338" cy="240" rx="16" ry="5" fill="#c9d6e0" stroke="#70879a" />
          <text x="338" y="292" textAnchor="middle" fontSize="7.5" fill="#9fc4d5" fontFamily="Arial, sans-serif">
            SAMPLE CONE
          </text>
        </g>

        {/* Source block */}
        <g filter="url(#softShadow)">
          <rect x="390" y="192" width="96" height="84" rx="5" fill="#293f52" stroke="#5c778b" />
          <circle cx="438" cy="234" r="22" fill="#1a2d3e" stroke="#5c778b" />
          <circle cx="438" cy="234" r="11" fill="#43a6c0" opacity="0.4" />
          <text x="438" y="296" textAnchor="middle" fontSize="7.5" fill="#9fc4d5" fontFamily="Arial, sans-serif">
            SOURCE / HEATER
          </text>
        </g>

        {/* Ion guide */}
        <g filter="url(#softShadow)">
          <rect x="492" y="272" width="86" height="66" rx="5" fill="#20384c" stroke="#4d6a7f" />
          {[0, 1, 2, 3].map((index) => (
            <line
              key={index}
              x1={506 + index * 16}
              y1="284"
              x2={506 + index * 16}
              y2="326"
              stroke="#8fa4b6"
              strokeWidth="4"
              strokeLinecap="round"
            />
          ))}
          <text x="535" y="354" textAnchor="middle" fontSize="7.5" fill="#9fc4d5" fontFamily="Arial, sans-serif">
            ION GUIDE
          </text>
        </g>

        {/* Vacuum */}
        <g filter="url(#softShadow)">
          <rect x="590" y="352" width="74" height="66" rx="5" fill="#293f52" stroke="#5c778b" />
          <circle cx="627" cy="380" r="18" fill="url(#metalDark)" stroke="#8fa4b6" />
          <circle cx="627" cy="380" r="8" fill="#587085" />
          <text x="627" y="436" textAnchor="middle" fontSize="7" fill="#9fc4d5" fontFamily="Arial, sans-serif">
            ROUGHING PUMP
          </text>
        </g>

        <Tube d="M298 220 C312 232 320 238 330 244" color="#2b9fbd" width={3} />
        <Tube d="M486 234 C500 246 514 260 524 272" color="#7c9f37" width={3} />
        <Tube d="M578 306 C600 324 618 340 630 352" color="#c9852f" width={3} />
        <Tube d="M664 400 C690 414 706 428 714 444" color="#9a6db5" width={3} dashed />
        <Screw x={154} y={176} />
        <Screw x={650} y={176} />
      </g>
      <text x="400" y="490" textAnchor="middle" fontSize="10" fill="#5f7284" fontFamily="Arial, sans-serif" letterSpacing="1.5">
        SOURCE VIEW — ENCLOSURE OPEN
      </text>
    </g>
  );
}

export function InstrumentScene({ scene, view = "exterior", label }: InstrumentSceneProps) {
  return (
    <svg
      className="instrument-scene"
      viewBox="0 0 800 520"
      role="img"
      aria-label={label ?? "Instrument schematic"}
    >
      <SceneDefs />
      <rect width="800" height="520" fill="#f7fafc" />
      <rect width="800" height="520" fill="url(#gridPattern)" opacity="0.75" />
      <rect x="1" y="1" width="798" height="518" fill="none" stroke="#d3e0ea" strokeWidth="2" />

      {scene === "stack" && <ModuleStackScene />}
      {scene === "module" && <ModuleScene view={view} />}
      {scene === "sampler" && <SamplerScene view={view} />}
      {scene === "detector" && <DetectorScene view={view} />}
      {scene === "pump" && <PumpScene view={view} />}
      {scene === "alliance" && <AllianceScene view={view} />}
      {scene === "ms" && <MassSpecScene view={view} />}

      <g opacity="0.65">
        <text x="26" y="34" fontSize="9" fill="#587086" fontFamily="Arial, sans-serif" letterSpacing="1.4">
          GRAPHICAL NAVIGATOR
        </text>
        <text x="774" y="498" textAnchor="end" fontSize="9" fill="#6d8195" fontFamily="Arial, sans-serif" letterSpacing="1.2">
          SCHEMATIC • NOT TO SCALE
        </text>
      </g>
    </svg>
  );
}
