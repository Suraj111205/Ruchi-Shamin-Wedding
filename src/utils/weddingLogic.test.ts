import test from 'node:test';
import assert from 'node:assert/strict';
import {
  buildWeddingCalendarIcs,
  calculateScratchTransparency,
  clampGuestCount,
  computeCountdown,
  formatRsvpSummary,
  getWrappedIndex,
  normalizeDigits,
  SCRATCH_REVEAL_THRESHOLD,
  toDevanagariDigits,
  validateRsvp,
} from './weddingLogic';

test('toDevanagariDigits and normalizeDigits round-trip numerals cleanly', () => {
  assert.equal(toDevanagariDigits('21/02/2027'), '२१/०२/२०२७');
  assert.equal(toDevanagariDigits(12), '१२');
  assert.equal(normalizeDigits('+९१ ९८७६५ ४३२१०'), '+91 98765 43210');
});

test('computeCountdown breaks down days, hours, minutes, seconds with zero padding', () => {
  const target = Date.parse('2027-02-21T12:27:00+05:30');
  const now = target - ((5 * 86400 + 3 * 3600 + 7 * 60 + 9) * 1000);
  const res = computeCountdown(target, now);

  assert.deepEqual(res, {
    totalDays: 5,
    days: '05',
    hours: '03',
    minutes: '07',
    seconds: '09',
    isComplete: false,
  });
});

test('computeCountdown dynamically decreases days left as date approaches wedding', () => {
  const target = Date.parse('2027-02-21T12:27:00+05:30');
  const earlier = Date.parse('2026-04-20T12:27:00+05:30');
  const tenDaysLater = earlier + 10 * 86400 * 1000;

  const first = computeCountdown(target, earlier);
  const second = computeCountdown(target, tenDaysLater);

  assert.equal(first.totalDays, 307);
  assert.equal(first.days, '307');
  assert.equal(second.totalDays, 297);
  assert.equal(second.days, '297');
  assert.equal(first.totalDays - second.totalDays, 10);
});

test('computeCountdown clamps negative time differences to zero', () => {
  const target = Date.parse('2027-02-21T12:27:00+05:30');
  const res = computeCountdown(target, target + 50000);

  assert.deepEqual(res, {
    totalDays: 0,
    days: '00',
    hours: '00',
    minutes: '00',
    seconds: '00',
    isComplete: true,
  });
});

test('calculateScratchTransparency detects threshold crossover accurately', () => {
  const opaque = new Uint8ClampedArray(160).fill(255);
  assert.equal(calculateScratchTransparency(opaque), 0);

  const mostlyCleared = new Uint8ClampedArray(160).fill(255);
  for (let sample = 0; sample < 7; sample++) {
    mostlyCleared[sample * 16 + 3] = 0;
  }
  const ratio = calculateScratchTransparency(mostlyCleared);
  assert.equal(ratio, 0.7);
  assert.equal(ratio > SCRATCH_REVEAL_THRESHOLD, true);
});

test('clampGuestCount enforces bounds 1..10', () => {
  assert.equal(clampGuestCount(1, -1), 1);
  assert.equal(clampGuestCount(1, 1), 2);
  assert.equal(clampGuestCount(10, 1), 10);
  assert.equal(clampGuestCount(5, -2), 3);
});

test('getWrappedIndex wraps cleanly forward and backward', () => {
  assert.equal(getWrappedIndex(0, -1, 4), 3);
  assert.equal(getWrappedIndex(3, 1, 4), 0);
  assert.equal(getWrappedIndex(1, 2, 4), 3);
});

test('validateRsvp catches missing name and short phone numbers and accepts Devanagari digits', () => {
  const emptyErrs = validateRsvp({ name: ' ', phone: '' });
  assert.ok(emptyErrs.name);
  assert.ok(emptyErrs.phone);

  const shortPhoneErrs = validateRsvp({ name: 'अमित कुलकर्णी', phone: '१२३' });
  assert.equal(shortPhoneErrs.name, undefined);
  assert.ok(shortPhoneErrs.phone);

  const validAscii = validateRsvp({ name: 'अमित कुलकर्णी', phone: '+91 98765 43210' });
  assert.deepEqual(validAscii, {});

  const validMarathi = validateRsvp({ name: 'अमित कुलकर्णी', phone: '+९१ ९८७६५ ४३२१०' });
  assert.deepEqual(validMarathi, {});
});

test('formatRsvpSummary handles attending and declining states in Marathi', () => {
  assert.equal(
    formatRsvpSummary({
      name: 'प्रिया देशमुख',
      phone: '+91 98765 43210',
      attending: true,
      guestCount: 3,
      message: '',
    }),
    'प्रिया देशमुख, आपल्या उपस्थितीची (३ पाहुणे) आनंदाने नोंद झाली आहे! सोहळ्यात भेटूया.'
  );

  assert.equal(
    formatRsvpSummary({
      name: 'रोहन पाटील',
      phone: '+91 98765 43210',
      attending: false,
      guestCount: 1,
      message: '',
    }),
    'रोहन पाटील, आपल्या प्रेमळ शुभेच्छांबद्दल मनःपूर्वक आभार. आपली उणीव आम्हाला नक्की भासेल.'
  );
});

test('buildWeddingCalendarIcs outputs valid Marathi wedding iCalendar metadata', () => {
  const ics = buildWeddingCalendarIcs();
  assert.ok(ics.includes('BEGIN:VCALENDAR'));
  assert.ok(ics.includes('DTSTART:20270221T065700Z'));
  assert.ok(ics.includes('SUMMARY:चि. सौ. कां रुची आणि चि. शमिन — शुभविवाह सोहळा'));
  assert.ok(ics.includes('LOCATION:श्री कुलस्वामिनी स्वामी समर्थ मंगल कार्यालय, टेंभे समर्थ नगर'));
  assert.ok(ics.includes('END:VCALENDAR'));
});
