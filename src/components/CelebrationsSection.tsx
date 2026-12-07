import { CELEBRATION_EVENTS, type CelebrationEvent } from '../data/weddingData';
import { CeremonyIllustration } from './CeremonyIllustration';
import { TiltCard3D } from './TiltCard3D';

interface CelebrationsSectionProps {
  onOpenMap: (event: CelebrationEvent) => void;
}

export function CelebrationsSection({ onOpenMap }: CelebrationsSectionProps) {
  return (
    <section id="celebrations" className="embossed-pattern">
      {CELEBRATION_EVENTS.map((event, idx) => (
        <div
          key={event.id}
          id={`celebration-${event.id}`}
          className="invitation-screen min-h-[100svh] px-page-margin py-8 flex flex-col justify-center"
        >
          {idx === 0 ? (
            <header className="text-center mb-gutter-lg">
              <p className="font-label text-label-sm font-medium text-light-on-surface-variant mb-1">
                सस्नेह निमंत्रण
              </p>
              <h2 className="font-display font-bold text-display-md-mobile text-light-on-surface">
                मंगळ सोहळा
              </h2>
            </header>
          ) : (
            <p className="text-center font-label text-label-sm font-medium text-light-on-surface-variant mb-gutter-md">
              मंगळ सोहळा
            </p>
          )}

          <TiltCard3D maxTilt={4}>
            <article className="arch-card relative bg-light-surface-container-low border-2 border-rose-gold/60 p-gutter-lg text-center shadow-sm">
              {/* Fluttering Butterfly */}
              <span
                className={`material-symbols-outlined absolute top-6 ${
                  event.butterflySide === 'left' ? 'left-5' : 'right-5'
                } text-rose-gold/80 text-headline-md animate-flutter`}
                aria-hidden="true"
              >
                flutter_dash
              </span>

              <div className="border border-rose-gold/35 arch-inner rounded-b-md px-gutter-md py-gutter-lg flex flex-col items-center gap-gutter-md">
                <CeremonyIllustration event={event} />

                <div>
                  <h3 className="font-display text-display-md-mobile text-light-on-surface text-balance">
                    {event.name}
                  </h3>
                  {event.subtitle && (
                    <p className="font-label text-label-sm font-medium text-light-secondary mt-1">
                      {event.subtitle}
                    </p>
                  )}
                </div>

                <div className="flex items-center gap-gutter-sm w-24" aria-hidden="true">
                  <span className="h-px flex-1 bg-rose-gold/50" />
                  <span className="w-1.5 h-1.5 rounded-full bg-rose-gold" />
                  <span className="h-px flex-1 bg-rose-gold/50" />
                </div>

                <div className="flex flex-col items-center gap-1.5">
                  <p className="font-label text-label-sm font-medium text-light-on-surface-variant">
                    {event.day}
                  </p>
                  <p className="font-headline text-title-md font-semibold text-light-on-surface flex items-center justify-center gap-1.5 tabular-nums">
                    <span className="material-symbols-outlined text-title-md text-light-secondary shrink-0" aria-hidden="true">
                      calendar_today
                    </span>
                    <span>{event.date}</span>
                  </p>
                  <p className="font-body text-body-lg text-light-on-surface-variant flex items-start justify-center gap-1.5 max-w-[290px] leading-relaxed">
                    <span className="material-symbols-outlined text-title-md text-light-secondary shrink-0 mt-1" aria-hidden="true">
                      schedule
                    </span>
                    <span>{event.time}</span>
                  </p>
                </div>

                <div className="flex flex-col items-center gap-1">
                  <p className="font-label text-label-sm font-medium text-light-secondary">
                    स्थळ
                  </p>
                  <p className="font-headline text-title-lg text-light-on-surface flex items-start justify-center gap-1 font-semibold max-w-[290px]">
                    <span className="material-symbols-outlined text-title-md text-light-secondary shrink-0 mt-1" aria-hidden="true">
                      location_on
                    </span>
                    <span>{event.venue}</span>
                  </p>
                  <p className="font-body text-body-md text-light-on-surface-variant max-w-[290px] leading-relaxed">
                    {event.location}
                  </p>
                </div>

                <footer>
                  <button
                    type="button"
                    onClick={() => onOpenMap(event)}
                    aria-label={`${event.name} स्थळ नकाशावर पहा`}
                    className="inline-flex items-center gap-gutter-sm px-gutter-lg py-2 min-h-[44px] rounded-full bg-light-surface-container-lowest border border-rose-gold/50 text-light-on-surface font-label text-label-sm font-medium tracking-wider hover:bg-light-surface-container transition-colors duration-150 whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary cursor-pointer"
                  >
                    <span className="material-symbols-outlined text-title-md text-light-secondary" aria-hidden="true">
                      map
                    </span>
                    <span>नकाशावर पहा</span>
                  </button>
                </footer>
              </div>
            </article>
          </TiltCard3D>
        </div>
      ))}
    </section>
  );
}
