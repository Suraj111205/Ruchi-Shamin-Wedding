import { COUPLE_DETAILS } from '../data/weddingData';
import { TiltCard3D } from './TiltCard3D';

export function GaneshaCard() {
  return (
    <section
      id="ganesha-card"
      className="invitation-screen relative min-h-[100svh] px-page-margin py-5 flex flex-col justify-center embossed-pattern"
    >
      {/* Three Hanging Rose-Gold Chandeliers matching reference video 0:12 */}
      <div className="relative flex justify-between items-start px-3 mb-1 z-10 pointer-events-none" aria-hidden="true">
        <svg className="w-11 h-20 animate-lantern text-rose-gold" viewBox="0 0 48 96" fill="none">
          <line x1="24" y1="0" x2="24" y2="26" stroke="#C88A7B" strokeWidth="1.2" />
          <path d="M16 32 Q24 22 32 32 L35 56 Q24 68 13 56 Z" fill="#FDE6EC" stroke="#C88A7B" strokeWidth="1.4" />
          <circle cx="24" cy="45" r="4.5" fill="#F6C28B" opacity="0.85" />
          <path d="M18 62 L18 76 M24 64 L24 82 M30 62 L30 76" stroke="#C88A7B" strokeWidth="1" strokeLinecap="round" />
        </svg>

        <svg
          className="w-14 h-24 animate-lantern text-rose-gold"
          style={{ animationDelay: '0.8s' }}
          viewBox="0 0 64 112"
          fill="none"
        >
          <line x1="32" y1="0" x2="32" y2="20" stroke="#C88A7B" strokeWidth="1.3" />
          <circle cx="32" cy="23" r="3" fill="#E5B9C5" stroke="#C88A7B" strokeWidth="1.1" />
          <path d="M19 36 Q32 22 45 36 L49 64 Q32 78 15 64 Z" fill="#FFF0F2" stroke="#C88A7B" strokeWidth="1.5" />
          <path d="M24 38 L24 62 M32 34 L32 66 M40 38 L40 62" stroke="#E5B9C5" strokeWidth="1" />
          <circle cx="32" cy="50" r="6" fill="#F7CA95" opacity="0.9" />
          <path d="M24 72 L24 88 M32 75 L32 96 M40 72 L40 88" stroke="#C88A7B" strokeWidth="1.1" strokeLinecap="round" />
        </svg>

        <svg
          className="w-11 h-20 animate-lantern text-rose-gold"
          style={{ animationDelay: '1.5s' }}
          viewBox="0 0 48 96"
          fill="none"
        >
          <line x1="24" y1="0" x2="24" y2="26" stroke="#C88A7B" strokeWidth="1.2" />
          <path d="M16 32 Q24 22 32 32 L35 56 Q24 68 13 56 Z" fill="#FDE6EC" stroke="#C88A7B" strokeWidth="1.4" />
          <circle cx="24" cy="45" r="4.5" fill="#F6C28B" opacity="0.85" />
          <path d="M18 62 L18 76 M24 64 L24 82 M30 62 L30 76" stroke="#C88A7B" strokeWidth="1" strokeLinecap="round" />
        </svg>
      </div>

      <TiltCard3D maxTilt={4}>
        <article className="arch-card bg-light-surface-container-low border-2 border-rose-gold/60 p-gutter-lg text-center shadow-sm">
          <div className="border border-rose-gold/35 arch-inner rounded-b-md px-5 py-7 sm:py-10 flex flex-col items-center justify-center gap-4">
            <p className="font-display font-semibold text-[clamp(1.15rem,4.6vw,1.35rem)] text-light-secondary">
              ॥ श्री गणेशाय नमः ॥
            </p>

            <p className="font-body text-[clamp(0.92rem,3.6vw,1.02rem)] text-light-on-surface-variant leading-relaxed">
              वक्रतुण्ड महाकाय सूर्यकोटि समप्रभ ।<br />
              निर्विघ्नं कुरु मे देव सर्वकार्येषु सर्वदा ॥
            </p>

            <p className="font-body text-[clamp(1.02rem,4vw,1.14rem)] text-light-on-surface max-w-prose text-pretty leading-relaxed">
              श्री गणेशाच्या कृपाशीर्वादाने,<br />
              आमच्या येथील शुभमंगल विवाह सोहळ्यास<br />
              आपली स्नेहपूर्ण उपस्थिती प्रार्थनीय आहे.
            </p>

            {/* Rose Floral Divider */}
            <div className="flex items-center justify-center gap-gutter-sm w-full my-1" aria-hidden="true">
              <span className="h-px w-16 bg-rose-gold/50" />
              <span className="material-symbols-outlined material-symbols-filled text-rose-gold text-title-lg">
                local_florist
              </span>
              <span className="h-px w-16 bg-rose-gold/50" />
            </div>

            {/* Bride Details FIRST as explicitly requested */}
            <div className="flex flex-col items-center gap-2">
              <h2 className="font-display font-bold text-[clamp(1.5rem,6vw,1.8rem)] text-light-on-surface leading-snug text-balance">
                {COUPLE_DETAILS.bride.fullName}
              </h2>
              <p className="font-body text-[clamp(0.96rem,3.8vw,1.06rem)] text-light-on-surface-variant leading-relaxed">
                {COUPLE_DETAILS.bride.parents}
              </p>
              <p className="font-body text-[clamp(0.94rem,3.7vw,1.04rem)] italic text-light-on-surface-variant max-w-[310px] leading-relaxed">
                {COUPLE_DETAILS.bride.address}
              </p>
            </div>

            <span className="font-display font-bold text-[clamp(1.25rem,5vw,1.5rem)] text-light-secondary my-0.5" aria-hidden="true">
              व
            </span>

            {/* Groom Details SECOND */}
            <div className="flex flex-col items-center gap-2">
              <h2 className="font-display font-bold text-[clamp(1.5rem,6vw,1.8rem)] text-light-on-surface leading-snug text-balance">
                {COUPLE_DETAILS.groom.fullName}
              </h2>
              <p className="font-body text-[clamp(0.96rem,3.8vw,1.06rem)] text-light-on-surface-variant leading-relaxed">
                {COUPLE_DETAILS.groom.parents}
              </p>
              <p className="font-body text-[clamp(0.94rem,3.7vw,1.04rem)] italic text-light-on-surface-variant max-w-[310px] leading-relaxed">
                {COUPLE_DETAILS.groom.address}
              </p>
            </div>
          </div>
        </article>
      </TiltCard3D>
    </section>
  );
}
