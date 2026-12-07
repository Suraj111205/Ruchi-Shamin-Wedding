interface CurtainTiebackProps {
  side: 'left' | 'right';
}

/**
 * Photorealistic braided blush-satin curtain tieback band, 3D sculpted knot,
 * pearl-gold cinch collar, and layered silk tassel positioned to hug the exact
 * gathered waist of the parted silk curtains.
 */
export function CurtainTieback({ side }: CurtainTiebackProps) {
  const id = (name: string) => `tie-${name}-${side}`;
  const isRight = side === 'right';

  return (
    <div
      className={`curtain-tassel ${
        isRight ? 'curtain-tassel-right right-0' : 'curtain-tassel-left left-0'
      } absolute top-[43.5%] w-[15%] min-w-[56px] max-w-[76px] pointer-events-none z-30`}
      aria-hidden="true"
    >
      <svg
        viewBox="0 0 80 154"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className={`w-full h-auto overflow-visible ${isRight ? '-scale-x-100' : ''}`}
      >
        <defs>
          {/* Soft fabric pinch shadow cast by the tight tieback band onto the gathered silk */}
          <linearGradient id={id('pinch-shadow')} x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#6D3C4A" stopOpacity="0" />
            <stop offset="45%" stopColor="#5D303D" stopOpacity="0.46" />
            <stop offset="100%" stopColor="#6D3C4A" stopOpacity="0" />
          </linearGradient>

          {/* Lush twisted champagne-blush satin rope gradient */}
          <linearGradient id={id('satin-cord')} x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#FFF7F4" />
            <stop offset="35%" stopColor="#F1CFD7" />
            <stop offset="72%" stopColor="#D69AA9" />
            <stop offset="100%" stopColor="#A66A7A" />
          </linearGradient>

          {/* Sculpted 3D rose-silk knot gradient */}
          <radialGradient id={id('knot-core')} cx="35%" cy="30%" r="68%">
            <stop offset="0%" stopColor="#FFF6F8" />
            <stop offset="42%" stopColor="#EDC3CE" />
            <stop offset="78%" stopColor="#C88798" />
            <stop offset="100%" stopColor="#945868" />
          </radialGradient>

          {/* Champagne gold-pearl tassel cap */}
          <linearGradient id={id('gold-cap')} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#FBECE4" />
            <stop offset="45%" stopColor="#D8A38F" />
            <stop offset="100%" stopColor="#9B6656" />
          </linearGradient>

          {/* Plush shaded blush-silk tassel body */}
          <linearGradient id={id('tassel-silk')} x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#B87A8A" />
            <stop offset="28%" stopColor="#F4CED8" />
            <stop offset="52%" stopColor="#FFF1F5" />
            <stop offset="76%" stopColor="#DF9FAF" />
            <stop offset="100%" stopColor="#9E6272" />
          </linearGradient>

          {/* Pearl bead radial luster */}
          <radialGradient id={id('pearl-bead')} cx="32%" cy="28%" r="68%">
            <stop offset="0%" stopColor="#FFFFFF" />
            <stop offset="55%" stopColor="#F8E7E3" />
            <stop offset="100%" stopColor="#C4A097" />
          </radialGradient>

          <filter id={id('tie-drop')} x="-25%" y="-15%" width="150%" height="135%">
            <feDropShadow dx="1.5" dy="3.5" stdDeviation="2.6" floodColor="#5B313E" floodOpacity="0.38" />
          </filter>
        </defs>

        {/* Realistic Fabric Pinch Crease Shadow above & below the cinched band */}
        <path
          d="M-2 30 Q24 44 48 48 Q24 58 -2 62 Z"
          fill={`url(#${id('pinch-shadow')})`}
        />

        {/* Subtle Gathered Silk Highlight Folds Radiating From the Knot */}
        <g stroke="#FFF6F8" strokeOpacity="0.45" strokeWidth="1.2" strokeLinecap="round">
          <path d="M12 18 Q28 34 42 46" />
          <path d="M24 14 Q34 32 44 45" />
          <path d="M42 54 Q30 74 22 96" />
          <path d="M45 56 Q37 78 34 102" />
        </g>

        {/* Main Wrapped Tieback Band + Sculpted Knot + Plush Hanging Silk Tassel */}
        <g filter={`url(#${id('tie-drop')})`}>
          {/* Back braided cord hugging tightly around the curtain waist */}
          <path
            d="M-4 34 C14 39, 30 43, 47 47 C48 50, 47 54, 44 55 C28 52, 12 49, -4 44 Z"
            fill={`url(#${id('satin-cord')})`}
            stroke="#9D6272"
            strokeWidth="0.7"
          />

          {/* Diagonal braided rope twists along the sash */}
          <g stroke="#B27383" strokeWidth="1.15" strokeLinecap="round" opacity="0.75">
            <path d="M4 36 C7 40, 6 44, 3 46" />
            <path d="M12 38 C15 42, 14 46, 11 48" />
            <path d="M20 40 C23 44, 22 48, 19 50" />
            <path d="M28 42 C31 46, 30 50, 27 52" />
            <path d="M36 44 C39 48, 38 52, 35 54" />
          </g>
          {/* Specular silk sheen along each rope twist */}
          <g stroke="#FFF9FB" strokeWidth="0.9" strokeLinecap="round" opacity="0.82">
            <path d="M6 37 C8 39, 8 42, 6 44" />
            <path d="M14 39 C16 41, 16 44, 14 46" />
            <path d="M22 41 C24 43, 24 46, 22 48" />
            <path d="M30 43 C32 45, 32 48, 30 50" />
            <path d="M38 45 C40 47, 40 50, 38 52" />
          </g>

          {/* Soft satin bow ear tucked neatly on the curtain side of the knot */}
          <path
            d="M44 47 C36 37, 26 39, 29 48 C31 53, 39 53, 45 52 Z"
            fill={`url(#${id('knot-core')})`}
            stroke="#A56878"
            strokeWidth="0.7"
          />
          <path
            d="M44 53 C36 60, 27 62, 29 54 C31 49, 39 50, 45 51 Z"
            fill={`url(#${id('knot-core')})`}
            stroke="#A56878"
            strokeWidth="0.7"
          />

          {/* Central 3D Sculpted Satin Knot gripping the cinched waist */}
          <ellipse
            cx="46.5"
            cy="51"
            rx="6.8"
            ry="6.2"
            fill={`url(#${id('knot-core')})`}
            stroke="#9B5F6F"
            strokeWidth="0.8"
          />
          <path
            d="M42.5 47.8 Q46.5 51.5 50.5 48.2"
            stroke="#9A5E6E"
            strokeWidth="0.9"
            strokeLinecap="round"
            opacity="0.65"
          />
          <path
            d="M43 53.5 Q46.5 50.5 50 53.5"
            stroke="#FFF4F7"
            strokeWidth="0.9"
            strokeLinecap="round"
            opacity="0.75"
          />

          {/* Short hanging satin cord from knot down to tassel crown */}
          <path
            d="M46.5 56.5 C46.2 61, 46.8 64, 46.5 68"
            stroke={`url(#${id('satin-cord')})`}
            strokeWidth="3.2"
            strokeLinecap="round"
          />

          {/* Pearl & Rose-Gold Bead Collar atop the Tassel */}
          <circle cx="46.5" cy="70.5" r="4.6" fill={`url(#${id('gold-cap')})`} stroke="#8F5A4B" strokeWidth="0.6" />
          <circle cx="43.3" cy="75.2" r="2.1" fill={`url(#${id('pearl-bead')})`} />
          <circle cx="46.5" cy="75.8" r="2.3" fill={`url(#${id('pearl-bead')})`} />
          <circle cx="49.7" cy="75.2" r="2.1" fill={`url(#${id('pearl-bead')})`} />

          {/* Wrapped satin bell-cap */}
          <path
            d="M40.5 76.5 C40.5 73.5, 52.5 73.5, 52.5 76.5 L54.2 84.5 C50 86.2, 43 86.2, 38.8 84.5 Z"
            fill={`url(#${id('gold-cap')})`}
            stroke="#935E50"
            strokeWidth="0.65"
          />
          <line x1="39.4" y1="81.5" x2="53.6" y2="81.5" stroke="#FFF4EF" strokeWidth="0.9" opacity="0.75" />

          {/* Plush Multi-Strand Blush Silk Tassel Skirt draping naturally downward */}
          <path
            d="M39.2 84.5 C36.8 102, 35.4 118, 34.8 134 C38.5 137.5, 42.5 139, 46.5 139.5 C50.5 139, 54.5 137.5, 58.2 134 C57.6 118, 56.2 102, 53.8 84.5 Z"
            fill={`url(#${id('tassel-silk')})`}
            stroke="#AE7181"
            strokeWidth="0.6"
          />

          {/* Fine Individual Silk Thread Lines & Shimmer Highlights */}
          <g stroke="#9F6373" strokeWidth="0.75" strokeLinecap="round" opacity="0.62">
            <path d="M41.5 85.5 L38.5 135.5" />
            <path d="M44 86 L42.5 138" />
            <path d="M46.5 86 L46.5 139" />
            <path d="M49 86 L50.5 138" />
            <path d="M51.5 85.5 L54.5 135.5" />
          </g>
          <g stroke="#FFF8FA" strokeWidth="0.85" strokeLinecap="round" opacity="0.68">
            <path d="M43 87 L41 132" />
            <path d="M47.6 87 L48.2 134" />
            <path d="M50.4 87 L52.6 130" />
          </g>
        </g>
      </svg>
    </div>
  );
}
