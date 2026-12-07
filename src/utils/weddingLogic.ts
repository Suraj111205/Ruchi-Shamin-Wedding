export interface CountdownParts {
  totalDays: number;
  days: string;
  hours: string;
  minutes: string;
  seconds: string;
  isComplete: boolean;
}

export interface RsvpSubmission {
  name: string;
  phone: string;
  attending: boolean;
  guestCount: number;
  message: string;
}

export interface RsvpValidationErrors {
  name?: string;
  phone?: string;
}

export const MIN_GUESTS = 1;
export const MAX_GUESTS = 10;
export const SCRATCH_REVEAL_THRESHOLD = 0.62;

const DEVANAGARI_DIGITS = ['०', '१', '२', '३', '४', '५', '६', '७', '८', '९'];

/**
 * Converts ASCII digits 0-9 into authentic Marathi Devanagari digits ०-९.
 */
export function toDevanagariDigits(value: string | number): string {
  return String(value).replace(/\d/g, (d) => DEVANAGARI_DIGITS[Number(d)] ?? d);
}

/**
 * Converts Devanagari digits ०-९ back to ASCII digits for phone validation.
 */
export function normalizeDigits(value: string): string {
  return value.replace(/[०-९]/g, (ch) => {
    const idx = DEVANAGARI_DIGITS.indexOf(ch);
    return idx >= 0 ? String(idx) : ch;
  });
}

/**
 * Computes formatted zero-padded countdown components between now and target.
 */
export function computeCountdown(targetMs: number, nowMs: number): CountdownParts {
  const diff = Math.max(0, targetMs - nowMs);
  const days = Math.floor(diff / (1000 * 60 * 60 * 24));
  const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
  const minutes = Math.floor((diff / (1000 * 60)) % 60);
  const seconds = Math.floor((diff / 1000) % 60);

  return {
    totalDays: days,
    days: String(days).padStart(2, '0'),
    hours: String(hours).padStart(2, '0'),
    minutes: String(minutes).padStart(2, '0'),
    seconds: String(seconds).padStart(2, '0'),
    isComplete: diff === 0,
  };
}

/**
 * Calculates the ratio of transparent pixels from an RGBA image data buffer,
 * sampling every 4th pixel (matching the scratch heart reveal mechanic).
 */
export function calculateScratchTransparency(rgbaData: ArrayLike<number>): number {
  const totalSamples = Math.floor(rgbaData.length / 16);
  if (totalSamples === 0) return 0;

  let transparentCount = 0;
  for (let i = 3; i < rgbaData.length; i += 16) {
    if (rgbaData[i] < 128) {
      transparentCount++;
    }
  }
  return transparentCount / totalSamples;
}

/**
 * Clamps guest count within [MIN_GUESTS, MAX_GUESTS].
 */
export function clampGuestCount(current: number, delta: number): number {
  return Math.max(MIN_GUESTS, Math.min(MAX_GUESTS, current + delta));
}

/**
 * Cyclic index calculation for photo carousels and quote lists.
 */
export function getWrappedIndex(current: number, delta: number, total: number): number {
  if (total <= 0) return 0;
  return (((current + delta) % total) + total) % total;
}

/**
 * Validates RSVP form inputs in Marathi (accepting both ASCII and Devanagari phone digits).
 */
export function validateRsvp(input: Pick<RsvpSubmission, 'name' | 'phone'>): RsvpValidationErrors {
  const errors: RsvpValidationErrors = {};
  const trimmedName = input.name.trim();
  const normalizedPhone = normalizeDigits(input.phone.trim());
  const digitsOnly = normalizedPhone.replace(/\D/g, '');

  if (trimmedName.length < 2) {
    errors.name = 'कृपया आपले संपूर्ण नाव लिहा.';
  }
  if (digitsOnly.length < 7) {
    errors.phone = 'कृपया वैध मोबाईल क्रमांक लिहा.';
  }
  return errors;
}

/**
 * Produces the personalized Marathi RSVP confirmation summary message.
 */
export function formatRsvpSummary(rsvp: RsvpSubmission): string {
  const cleanName = rsvp.name.trim();
  if (rsvp.attending) {
    const countMarathi = toDevanagariDigits(rsvp.guestCount);
    return `${cleanName}, आपल्या उपस्थितीची (${countMarathi} पाहुणे) आनंदाने नोंद झाली आहे! सोहळ्यात भेटूया.`;
  }
  return `${cleanName}, आपल्या प्रेमळ शुभेच्छांबद्दल मनःपूर्वक आभार. आपली उणीव आम्हाला नक्की भासेल.`;
}

/**
 * Builds an RFC 5545 iCalendar string for saving Ruchi & Shamin's wedding date
 * (Sunday, 21 Feb 2027 at 12:27 PM IST = 06:57 UTC).
 */
export function buildWeddingCalendarIcs(): string {
  return [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//Ruchi & Shamin Shubh Vivah//MR',
    'BEGIN:VEVENT',
    'UID:ruchi-shamin-shubh-vivah-20270221@bhovad-family',
    'DTSTART:20270221T065700Z',
    'DTEND:20270221T105700Z',
    'SUMMARY:चि. सौ. कां रुची आणि चि. शमिन — शुभविवाह सोहळा',
    'LOCATION:श्री कुलस्वामिनी स्वामी समर्थ मंगल कार्यालय, टेंभे समर्थ नगर',
    'DESCRIPTION:श्री गणेशाच्या कृपाशीर्वादाने, चि. सौ. कां रुची सुभाष भोवड व चि. शमिन मिलिंद चव्हाण यांचा शुभविवाह सोहळा. निमंत्रक समस्त भोवड परिवार.',
    'END:VEVENT',
    'END:VCALENDAR',
  ].join('\r\n');
}
