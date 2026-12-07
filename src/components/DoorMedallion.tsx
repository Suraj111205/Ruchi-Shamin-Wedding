interface DoorMedallionProps {
  side: 'left' | 'right';
}

/**
 * Half-clipped ornate sculpted door medallion mounted directly onto each 3D hinged door leaf.
 * Because the left and right halves travel with the swinging doors, they split cleanly down the
 * center seam when tapped and completely hide the underlying door medallion throughout the motion.
 */
export function DoorMedallion({ side }: DoorMedallionProps) {
  const id = (name: string) => `${name}-${side}`;
  const positionClass = side === 'left' ? 'left-full -translate-x-1/2' : 'left-0 -translate-x-1/2';

  return (
    <div
      className={`pointer-events-none select-none absolute top-[50.8%] ${positionClass} -translate-y-1/2 z-20 w-[144%] aspect-[260/364]`}
      aria-hidden="true"
    >
      <svg
        viewBox="0 0 260 364"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="w-full h-full overflow-visible"
      >
        <defs>
          <path
            id={id('plaque-shape')}
            d="M130 10
               C138 22, 146 30, 158 32
               C176 34, 198 44, 204 62
               C209 76, 206 86, 214 96
               C226 110, 232 128, 228 144
               C226 154, 232 166, 245 182
               C232 198, 226 210, 228 220
               C232 236, 226 254, 214 268
               C206 278, 209 288, 204 302
               C198 320, 176 330, 158 332
               C146 334, 138 342, 130 354
               C122 342, 114 334, 102 332
               C84 330, 62 320, 56 302
               C51 288, 54 278, 46 268
               C34 254, 28 236, 32 220
               C34 210, 28 198, 15 182
               C28 166, 34 154, 32 144
               C28 128, 34 110, 46 96
               C54 86, 51 76, 56 62
               C62 44, 84 34, 102 32
               C114 30, 122 22, 130 10 Z"
          />

          <clipPath id={id('plaque-clip')}>
            <use href={`#${id('plaque-shape')}`} />
          </clipPath>

          <radialGradient id={id('plaque-paper')} cx="34%" cy="28%" r="76%">
            <stop offset="0%" stopColor="#F8F2EC" />
            <stop offset="52%" stopColor="#EFE6DF" />
            <stop offset="86%" stopColor="#E4D7CE" />
            <stop offset="100%" stopColor="#D4C2B7" />
          </radialGradient>

          <linearGradient id={id('blush-collar')} x1="12%" y1="8%" x2="88%" y2="92%">
            <stop offset="0%" stopColor="#F5DDD7" />
            <stop offset="50%" stopColor="#E7C4BC" />
            <stop offset="100%" stopColor="#CFA399" />
          </linearGradient>

          <linearGradient id={id('rose-copper-foil')} x1="10%" y1="6%" x2="90%" y2="94%">
            <stop offset="0%" stopColor="#E4B3A2" />
            <stop offset="32%" stopColor="#C48774" />
            <stop offset="68%" stopColor="#9E6554" />
            <stop offset="100%" stopColor="#7C4C3E" />
          </linearGradient>

          <linearGradient id={id('filigree-bronze')} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#BE8574" />
            <stop offset="50%" stopColor="#966151" />
            <stop offset="100%" stopColor="#74493C" />
          </linearGradient>

          <radialGradient id={id('pearl-luster')} cx="32%" cy="28%" r="68%">
            <stop offset="0%" stopColor="#FFFFFF" />
            <stop offset="36%" stopColor="#F9EAE5" />
            <stop offset="72%" stopColor="#DFC2BA" />
            <stop offset="100%" stopColor="#A68278" />
          </radialGradient>

          <filter id={id('plaque-ground-shadow')} x="-16%" y="-12%" width="136%" height="128%">
            <feDropShadow dx="2.5" dy="7" stdDeviation="5.5" floodColor="#2F3625" floodOpacity="0.44" />
            <feDropShadow dx="0" dy="1.8" stdDeviation="2" floodColor="#3A2D26" floodOpacity="0.28" />
          </filter>

          <filter id={id('cotton-paper-grain')} x="0%" y="0%" width="100%" height="100%">
            <feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="3" seed="7" result="noise" />
            <feColorMatrix
              type="matrix"
              values="0 0 0 0 0.45
                      0 0 0 0 0.36
                      0 0 0 0 0.32
                      0 0 0 0.085 0"
              in="noise"
            />
          </filter>

          <filter id={id('pearl-shadow')} x="-30%" y="-30%" width="160%" height="160%">
            <feDropShadow dx="0.6" dy="1.4" stdDeviation="1.3" floodColor="#4E352C" floodOpacity="0.42" />
          </filter>

          <filter id={id('foil-emboss')} x="-10%" y="-10%" width="120%" height="120%">
            <feDropShadow dx="0" dy="0.7" stdDeviation="0.45" floodColor="#FFF9F5" floodOpacity="0.62" />
          </filter>
        </defs>

        {/* Grounded Sculpted Plaque Base with Rose-Copper Rim */}
        <g filter={`url(#${id('plaque-ground-shadow')})`}>
          <use
            href={`#${id('plaque-shape')}`}
            fill={`url(#${id('blush-collar')})`}
            stroke={`url(#${id('rose-copper-foil')})`}
            strokeWidth="3.8"
            strokeLinejoin="round"
          />
        </g>

        {/* Inner Warm Alabaster Cardstock Inset */}
        <g clipPath={`url(#${id('plaque-clip')})`}>
          <path
            d="M130 19
               C137 30, 145 37, 156 39
               C173 41, 193 50, 198 66
               C203 79, 200 89, 208 99
               C219 112, 224 128, 220 143
               C218 154, 224 166, 236 182
               C224 198, 218 210, 220 221
               C224 236, 219 252, 208 265
               C200 275, 203 285, 198 298
               C193 314, 173 323, 156 325
               C145 327, 137 334, 130 345
               C123 334, 115 327, 104 325
               C87 323, 67 314, 62 298
               C57 285, 60 275, 52 265
               C41 252, 36 236, 40 221
               C42 210, 36 198, 24 182
               C36 166, 42 154, 40 143
               C36 128, 41 112, 52 99
               C60 89, 57 79, 62 66
               C67 50, 87 41, 104 39
               C115 37, 123 30, 130 19 Z"
            fill={`url(#${id('plaque-paper')})`}
            stroke="rgba(184, 127, 110, 0.38)"
            strokeWidth="1.2"
          />

          <rect x="0" y="0" width="260" height="364" filter={`url(#${id('cotton-paper-grain')})`} opacity="0.95" />
          <rect x="0" y="0" width="260" height="364" fill={`url(#${id('plaque-paper')})`} opacity="0.16" />
        </g>

        {/* Brushed Rose-Bronze Baroque Filigree Scrollwork — Left Half */}
        <g
          stroke={`url(#${id('filigree-bronze')})`}
          strokeWidth="1.85"
          strokeLinecap="round"
          fill="none"
          filter={`url(#${id('foil-emboss')})`}
        >
          <path d="M116 46 C100 54, 86 52, 74 64 C65 73, 68 85, 76 85 C83 85, 84 77, 79 75" />
          <path d="M98 52 C92 60, 84 61, 80 57" strokeWidth="1.35" />
          <path d="M64 88 C51 96, 46 112, 50 128 C53 140, 48 156, 36 168" />
          <path d="M51 114 C60 112, 66 119, 61 126 C57 130, 52 127, 54 123" strokeWidth="1.45" />
          <path d="M36 168 C29 175, 29 189, 36 196" />
          <path d="M40 164 C47 166, 48 175, 42 177 C38 178, 36 174, 39 172" strokeWidth="1.4" />
          <path d="M40 200 C47 198, 48 189, 42 187 C38 186, 36 190, 39 192" strokeWidth="1.4" />
          <path d="M36 196 C48 208, 53 224, 50 236 C46 252, 51 268, 64 276" />
          <path d="M51 250 C60 252, 66 245, 61 238 C57 234, 52 237, 54 241" strokeWidth="1.45" />
          <path d="M116 318 C100 310, 86 312, 74 300 C65 291, 68 279, 76 279 C83 279, 84 287, 79 289" />
          <path d="M98 312 C92 304, 84 303, 80 307" strokeWidth="1.35" />
        </g>

        {/* Brushed Rose-Bronze Baroque Filigree Scrollwork — Right Half */}
        <g
          transform="translate(260, 0) scale(-1, 1)"
          stroke={`url(#${id('filigree-bronze')})`}
          strokeWidth="1.85"
          strokeLinecap="round"
          fill="none"
          filter={`url(#${id('foil-emboss')})`}
        >
          <path d="M116 46 C100 54, 86 52, 74 64 C65 73, 68 85, 76 85 C83 85, 84 77, 79 75" />
          <path d="M98 52 C92 60, 84 61, 80 57" strokeWidth="1.35" />
          <path d="M64 88 C51 96, 46 112, 50 128 C53 140, 48 156, 36 168" />
          <path d="M51 114 C60 112, 66 119, 61 126 C57 130, 52 127, 54 123" strokeWidth="1.45" />
          <path d="M36 168 C29 175, 29 189, 36 196" />
          <path d="M40 164 C47 166, 48 175, 42 177 C38 178, 36 174, 39 172" strokeWidth="1.4" />
          <path d="M40 200 C47 198, 48 189, 42 187 C38 186, 36 190, 39 192" strokeWidth="1.4" />
          <path d="M36 196 C48 208, 53 224, 50 236 C46 252, 51 268, 64 276" />
          <path d="M51 250 C60 252, 66 245, 61 238 C57 234, 52 237, 54 241" strokeWidth="1.45" />
          <path d="M116 318 C100 310, 86 312, 74 300 C65 291, 68 279, 76 279 C83 279, 84 287, 79 289" />
          <path d="M98 312 C92 304, 84 303, 80 307" strokeWidth="1.35" />
        </g>

        {/* Small Rose-Copper Leaf Accents */}
        <g fill={`url(#${id('filigree-bronze')})`} opacity="0.9">
          <path d="M107 49 Q98 44 93 50 Q101 55 107 49 Z" />
          <path d="M153 49 Q162 44 167 50 Q159 55 153 49 Z" />
          <path d="M107 315 Q98 320 93 314 Q101 309 107 315 Z" />
          <path d="M153 315 Q162 320 167 314 Q159 309 153 315 Z" />
        </g>

        {/* Top 3-Pearl Cluster */}
        <g filter={`url(#${id('pearl-shadow')})`}>
          <circle cx="118.5" cy="43.5" r="5.2" fill={`url(#${id('pearl-luster')})`} />
          <circle cx="141.5" cy="43.5" r="5.2" fill={`url(#${id('pearl-luster')})`} />
          <circle cx="130" cy="35" r="6.5" fill={`url(#${id('pearl-luster')})`} />
        </g>

        {/* Bottom 3-Pearl Cluster */}
        <g filter={`url(#${id('pearl-shadow')})`}>
          <circle cx="118.5" cy="320.5" r="5.2" fill={`url(#${id('pearl-luster')})`} />
          <circle cx="141.5" cy="320.5" r="5.2" fill={`url(#${id('pearl-luster')})`} />
          <circle cx="130" cy="329" r="6.5" fill={`url(#${id('pearl-luster')})`} />
        </g>

        {/* Center Top Botanical Leaf Sprig */}
        <g fill={`url(#${id('filigree-bronze')})`} filter={`url(#${id('foil-emboss')})`}>
          <path d="M130 98 C134 109, 134 121, 130 132 C126 121, 126 109, 130 98 Z" />
          <path d="M128 134 C120 129, 114 121, 113 112 C121 117, 126 125, 128 134 Z" />
          <path d="M132 134 C140 129, 146 121, 147 112 C139 117, 134 125, 132 134 Z" />
          <path d="M127 137 C118 136, 110 132, 106 126 C114 127, 122 131, 127 137 Z" />
          <path d="M133 137 C142 136, 150 132, 154 126 C146 127, 138 131, 133 137 Z" />
          <rect x="129.2" y="131" width="1.6" height="9" rx="0.8" />
        </g>

        {/* Top Tapered Rose-Gold Rule + Center Diamond */}
        <g opacity="0.85">
          <line x1="88" y1="154" x2="123" y2="154" stroke="#B07968" strokeWidth="0.9" />
          <polygon points="130,151 133,154 130,157 127,154" fill="#935E4E" />
          <line x1="137" y1="154" x2="172" y2="154" stroke="#B07968" strokeWidth="0.9" />
        </g>

        {/* Classic Serif "TAP TO OPEN" in Deep Rose-Bronze Foil */}
        <text
          x="130"
          y="187"
          textAnchor="middle"
          fill="#73483C"
          filter={`url(#${id('foil-emboss')})`}
          style={{
            fontFamily: '"Cinzel", Georgia, "Times New Roman", serif',
            fontSize: '18.5px',
            fontWeight: 600,
            letterSpacing: '0.075em',
          }}
        >
          TAP TO OPEN
        </text>

        {/* Bottom Tapered Rose-Gold Rule + Center Diamond */}
        <g opacity="0.85">
          <line x1="88" y1="210" x2="123" y2="210" stroke="#B07968" strokeWidth="0.9" />
          <polygon points="130,207 133,210 130,213 127,210" fill="#935E4E" />
          <line x1="137" y1="210" x2="172" y2="210" stroke="#B07968" strokeWidth="0.9" />
        </g>

        {/* Center Bottom Inverted Botanical Leaf Sprig */}
        <g
          transform="translate(0, 364) scale(1, -1)"
          fill={`url(#${id('filigree-bronze')})`}
          filter={`url(#${id('foil-emboss')})`}
        >
          <path d="M130 98 C134 109, 134 121, 130 132 C126 121, 126 109, 130 98 Z" />
          <path d="M128 134 C120 129, 114 121, 113 112 C121 117, 126 125, 128 134 Z" />
          <path d="M132 134 C140 129, 146 121, 147 112 C139 117, 134 125, 132 134 Z" />
          <path d="M127 137 C118 136, 110 132, 106 126 C114 127, 122 131, 127 137 Z" />
          <path d="M133 137 C142 136, 150 132, 154 126 C146 127, 138 131, 133 137 Z" />
          <rect x="129.2" y="131" width="1.6" height="9" rx="0.8" />
        </g>
      </svg>
    </div>
  );
}
