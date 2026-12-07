import { useEffect, useState, type FormEvent } from 'react';
import {
  clampGuestCount,
  formatRsvpSummary,
  MAX_GUESTS,
  MIN_GUESTS,
  toDevanagariDigits,
  validateRsvp,
  type RsvpSubmission,
  type RsvpValidationErrors,
} from '../utils/weddingLogic';

interface RsvpSectionProps {
  onNotify: (message: string) => void;
}

const STORAGE_KEY = 'ruchi_shamin_rsvp_v1';

function loadSavedRsvp(): RsvpSubmission | null {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as Partial<RsvpSubmission>;
    if (typeof parsed.name === 'string' && typeof parsed.phone === 'string') {
      return {
        name: parsed.name,
        phone: parsed.phone,
        attending: typeof parsed.attending === 'boolean' ? parsed.attending : true,
        guestCount:
          typeof parsed.guestCount === 'number'
            ? clampGuestCount(parsed.guestCount, 0)
            : 1,
        message: typeof parsed.message === 'string' ? parsed.message : '',
      };
    }
    return null;
  } catch {
    return null;
  }
}

export function RsvpSection({ onNotify }: RsvpSectionProps) {
  const [savedRsvp, setSavedRsvp] = useState<RsvpSubmission | null>(() => loadSavedRsvp());
  const [name, setName] = useState(savedRsvp?.name ?? '');
  const [phone, setPhone] = useState(savedRsvp?.phone ?? '');
  const [attending, setAttending] = useState(savedRsvp?.attending ?? true);
  const [guestCount, setGuestCount] = useState(savedRsvp?.guestCount ?? 1);
  const [message, setMessage] = useState(savedRsvp?.message ?? '');
  const [submitted, setSubmitted] = useState(Boolean(savedRsvp));
  const [errors, setErrors] = useState<RsvpValidationErrors>({});

  useEffect(() => {
    if (!savedRsvp) return;
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(savedRsvp));
    } catch {
      // Ignore storage quota issues
    }
  }, [savedRsvp]);

  const handleStepGuests = (delta: number) => {
    setGuestCount((prev) => clampGuestCount(prev, delta));
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const validationErrors = validateRsvp({ name, phone });
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    const record: RsvpSubmission = {
      name: name.trim(),
      phone: phone.trim(),
      attending,
      guestCount,
      message: message.trim(),
    };
    setErrors({});
    setSavedRsvp(record);
    setSubmitted(true);
    onNotify('आपली उपस्थिती नोंदवली गेली आहे');
  };

  const handleEdit = () => {
    setSubmitted(false);
  };

  return (
    <section
      id="rsvp"
      className="invitation-screen min-h-[100svh] px-page-margin py-8 flex flex-col justify-center embossed-pattern"
    >
      <header className="text-center mb-gutter-md">
        <p className="font-label text-label-sm font-medium text-light-on-surface-variant mb-1">
          कृपया आपली उपस्थिती कळवा
        </p>
        <h2 className="font-display text-display-md-mobile text-light-on-surface">
          आपण सोहळ्यास येणार ना?
        </h2>
      </header>

      <article className="arch-card bg-light-surface-container-low border-2 border-rose-gold/60 p-gutter-lg shadow-sm">
        {!submitted ? (
          <form id="rsvp-form" onSubmit={handleSubmit} noValidate className="flex flex-col gap-3 pt-gutter-sm">
            <p className="font-body text-body-lg italic text-light-on-surface-variant text-center mb-1">
              आपल्या उपस्थितीने आमचा सोहळा अधिकच खुलून जाईल.
            </p>

            {/* Name */}
            <label className="flex flex-col gap-gutter-xs" htmlFor="rsvp-name">
              <span className="font-label text-label-sm font-medium text-light-on-surface-variant">
                आपले नाव
              </span>
              <input
                id="rsvp-name"
                type="text"
                required
                value={name}
                onChange={(e) => {
                  setName(e.target.value);
                  if (errors.name) setErrors((prev) => ({ ...prev, name: undefined }));
                }}
                placeholder="संपूर्ण नाव"
                aria-invalid={Boolean(errors.name)}
                aria-describedby={errors.name ? 'rsvp-name-error' : undefined}
                className={`w-full rounded bg-light-surface-container-lowest border px-gutter-md py-3 font-body text-body-lg text-light-on-surface placeholder:text-light-on-surface-variant/60 focus:outline-none focus:ring-1 ${
                  errors.name
                    ? 'border-light-error focus:border-light-error focus:ring-light-error'
                    : 'border-light-outline-variant/60 focus:border-light-primary focus:ring-light-primary'
                }`}
              />
              {errors.name && (
                <span id="rsvp-name-error" role="alert" className="font-body text-body-md text-light-error">
                  {errors.name}
                </span>
              )}
            </label>

            {/* Phone */}
            <label className="flex flex-col gap-gutter-xs" htmlFor="rsvp-phone">
              <span className="font-label text-label-sm font-medium text-light-on-surface-variant">
                मोबाईल क्रमांक
              </span>
              <input
                id="rsvp-phone"
                type="tel"
                inputMode="tel"
                required
                value={phone}
                onChange={(e) => {
                  setPhone(e.target.value);
                  if (errors.phone) setErrors((prev) => ({ ...prev, phone: undefined }));
                }}
                placeholder="+९१ ९८७६५ ४३२१०"
                aria-invalid={Boolean(errors.phone)}
                aria-describedby={errors.phone ? 'rsvp-phone-error' : undefined}
                className={`w-full rounded bg-light-surface-container-lowest border px-gutter-md py-3 font-body text-body-lg text-light-on-surface placeholder:text-light-on-surface-variant/60 focus:outline-none focus:ring-1 ${
                  errors.phone
                    ? 'border-light-error focus:border-light-error focus:ring-light-error'
                    : 'border-light-outline-variant/60 focus:border-light-primary focus:ring-light-primary'
                }`}
              />
              {errors.phone && (
                <span id="rsvp-phone-error" role="alert" className="font-body text-body-md text-light-error">
                  {errors.phone}
                </span>
              )}
            </label>

            {/* Attendance Toggle */}
            <div className="flex flex-col gap-gutter-xs" role="group" aria-label="आपण उपस्थित राहणार का?">
              <span className="font-label text-label-sm font-medium text-light-on-surface-variant">
                आपण उपस्थित राहणार का?
              </span>
              <div className="grid grid-cols-2 gap-gutter-sm">
                <button
                  id="btn-accept"
                  type="button"
                  aria-pressed={attending}
                  onClick={() => setAttending(true)}
                  className={`min-h-[44px] py-2.5 px-2.5 rounded-full font-body text-body-md transition-colors duration-150 whitespace-nowrap cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary ${
                    attending
                      ? 'bg-light-primary text-light-on-primary shadow-sm'
                      : 'bg-light-surface-container-lowest border border-light-outline-variant text-light-on-surface-variant hover:bg-light-surface-container'
                  }`}
                >
                  नक्की उपस्थित राहू
                </button>
                <button
                  id="btn-decline"
                  type="button"
                  aria-pressed={!attending}
                  onClick={() => setAttending(false)}
                  className={`min-h-[44px] py-2.5 px-2.5 rounded-full font-body text-body-md transition-colors duration-150 whitespace-nowrap cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary ${
                    !attending
                      ? 'bg-light-primary text-light-on-primary shadow-sm'
                      : 'bg-light-surface-container-lowest border border-light-outline-variant text-light-on-surface-variant hover:bg-light-surface-container'
                  }`}
                >
                  येता येणार नाही
                </button>
              </div>
            </div>

            {/* Guest Stepper */}
            <div className={`flex flex-col gap-gutter-xs transition-opacity ${attending ? 'opacity-100' : 'opacity-55'}`}>
              <span className="font-label text-label-sm font-medium text-light-on-surface-variant">
                पाहुण्यांची संख्या
              </span>
              <div className="flex items-center justify-between gap-gutter-sm">
                <button
                  type="button"
                  onClick={() => handleStepGuests(-1)}
                  disabled={!attending || guestCount <= MIN_GUESTS}
                  aria-label="पाहुण्यांची संख्या कमी करा"
                  className="w-11 h-11 rounded-full bg-light-surface-container-lowest border border-light-outline-variant text-light-on-surface font-label text-title-lg flex items-center justify-center hover:bg-light-surface-container disabled:opacity-45 disabled:cursor-not-allowed cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
                >
                  -
                </button>
                <div className="flex-1 rounded bg-light-surface-container-lowest border border-light-outline-variant/60 py-2.5 text-center font-headline text-title-lg text-light-on-surface tabular-nums font-semibold">
                  <span id="guest-count" data-testid="guest-count">
                    {toDevanagariDigits(guestCount)}
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() => handleStepGuests(1)}
                  disabled={!attending || guestCount >= MAX_GUESTS}
                  aria-label="पाहुण्यांची संख्या वाढवा"
                  className="w-11 h-11 rounded-full bg-light-surface-container-lowest border border-light-outline-variant text-light-on-surface font-label text-title-lg flex items-center justify-center hover:bg-light-surface-container disabled:opacity-45 disabled:cursor-not-allowed cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
                >
                  +
                </button>
              </div>
            </div>

            {/* Message */}
            <label className="flex flex-col gap-gutter-xs" htmlFor="rsvp-message">
              <span className="font-label text-label-sm font-medium text-light-on-surface-variant">
                शुभेच्छा संदेश (ऐच्छिक)
              </span>
              <textarea
                id="rsvp-message"
                rows={2}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="आपल्या शुभेच्छा व आशीर्वाद..."
                className="w-full rounded bg-light-surface-container-lowest border border-light-outline-variant/60 px-gutter-md py-3 font-body text-body-lg text-light-on-surface placeholder:text-light-on-surface-variant/60 focus:border-light-primary focus:ring-1 focus:ring-light-primary focus:outline-none"
              />
            </label>

            {/* Submit Button */}
            <button
              type="submit"
              className="w-full py-3.5 min-h-[48px] rounded-full bg-light-primary text-light-on-primary font-label text-label-lg font-medium shadow-sm hover:bg-light-primary-container transition-colors duration-150 mt-1 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
            >
              उपस्थिती कळवा
            </button>
          </form>
        ) : (
          <div id="rsvp-success" className="py-gutter-xl text-center flex flex-col items-center gap-gutter-md">
            <span
              className="material-symbols-outlined material-symbols-filled text-display-lg-mobile text-light-primary"
              aria-hidden="true"
            >
              verified
            </span>
            <h3 className="font-display text-display-md-mobile text-light-on-surface">मनःपूर्वक धन्यवाद!</h3>
            <p id="rsvp-summary" data-testid="rsvp-summary" className="font-body text-body-lg text-light-on-surface-variant leading-relaxed">
              {savedRsvp ? formatRsvpSummary(savedRsvp) : ''}
            </p>
            {savedRsvp?.message && (
              <p className="font-body text-body-md italic text-light-secondary max-w-xs">
                &ldquo;{savedRsvp.message}&rdquo;
              </p>
            )}
            <button
              type="button"
              onClick={handleEdit}
              className="px-gutter-lg py-2.5 min-h-[44px] rounded-full bg-light-surface-container-lowest border border-rose-gold/50 text-light-on-surface font-label text-label-sm font-medium hover:bg-light-surface-container transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
            >
              माहिती बदला
            </button>
          </div>
        )}
      </article>
    </section>
  );
}
