import type { CelebrationEvent } from '../data/weddingData';
import { SafeImage } from './SafeImage';

interface CeremonyIllustrationProps {
  event: CelebrationEvent;
}

export function CeremonyIllustration({ event }: CeremonyIllustrationProps) {
  if (event.illustrationUrl) {
    return (
      <SafeImage
        src={event.illustrationUrl}
        alt={event.illustrationAlt}
        className="w-36 h-36 object-contain blend-card-art rounded-full"
        fallbackLabel={event.name}
      />
    );
  }

  // चहापाणी व साखरपुडा — Traditional Marathi Mangal Kalash, Ring Platter & Festive Cup Illustration
  return (
    <div
      role="img"
      aria-label={event.illustrationAlt}
      className="w-36 h-36 flex items-center justify-center"
    >
      <svg viewBox="0 0 160 160" className="w-full h-full" fill="none" aria-hidden="true">
        <defs>
          <radialGradient id="sakharpuda-wash" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#FBE6CC" stopOpacity="0.95" />
            <stop offset="68%" stopColor="#F8DCE4" stopOpacity="0.58" />
            <stop offset="100%" stopColor="#FFF0F2" stopOpacity="0" />
          </radialGradient>
        </defs>
        <circle cx="80" cy="80" r="72" fill="url(#sakharpuda-wash)" />

        {/* Ornamental Floral Arch Halo */}
        <circle cx="80" cy="78" r="52" stroke="#C88A7B" strokeWidth="1.2" strokeDasharray="3 3" />

        {/* Decorative Brass Thali */}
        <ellipse cx="80" cy="118" rx="52" ry="12" fill="#F2D49B" stroke="#B67F45" strokeWidth="1.6" />
        <ellipse cx="80" cy="117" rx="44" ry="8" fill="#FFF4E2" stroke="#D8A763" strokeWidth="1" />

        {/* Traditional Mangal Kalash with Mango Leaves & Coconut (Left-Center) */}
        <path
          d="M52 72 C46 58 54 48 64 56 C62 42 74 42 74 56 C84 48 92 58 84 72"
          fill="#6E8B5E"
          stroke="#4C6242"
          strokeWidth="1.2"
        />
        <ellipse cx="68" cy="64" rx="11" ry="13" fill="#B6774C" stroke="#7A4929" strokeWidth="1.3" />
        <path
          d="M52 76 C45 84 46 105 56 113 H80 C90 105 91 84 84 76 Z"
          fill="#E8A963"
          stroke="#A66A2E"
          strokeWidth="1.5"
        />
        <ellipse cx="68" cy="76" rx="16" ry="4" fill="#F5C989" stroke="#A66A2E" strokeWidth="1.2" />
        {/* Sacred Swastik Dot Accent */}
        <circle cx="68" cy="95" r="3" fill="#C83E3B" />

        {/* Engagement Ring Velvet Cushion & Golden Rings (Right-Center) */}
        <rect x="88" y="88" width="32" height="24" rx="7" fill="#F4B4C2" stroke="#C88A7B" strokeWidth="1.4" />
        <circle cx="99" cy="94" r="7.5" stroke="#D4A23C" strokeWidth="2.4" fill="none" />
        <circle cx="109" cy="96" r="7.5" stroke="#E0B450" strokeWidth="2.4" fill="none" />
        <path d="M99 84 L101 87 L99 89 L97 87 Z" fill="#FFF8F8" stroke="#C88A7B" strokeWidth="0.9" />

        {/* Marigold & Rose Petals on Platter */}
        <circle cx="44" cy="116" r="5" fill="#F0A83A" stroke="#C97C18" strokeWidth="1" />
        <circle cx="116" cy="116" r="5" fill="#E38A9B" stroke="#B65B6F" strokeWidth="1" />
        <circle cx="82" cy="120" r="3.5" fill="#F0A83A" />
      </svg>
    </div>
  );
}
