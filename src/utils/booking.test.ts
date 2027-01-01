import test from 'node:test';
import assert from 'node:assert/strict';
import {
  INITIAL_DRAFT,
  buildCalendarDays,
  filterGalleryItems,
  formatWhatsAppMessage,
  getNextLightboxIndex,
  validateStep1,
  validateStep2,
  validateStep3,
  validateStep4,
  type TattooArtwork,
} from './booking';

test('validateStep1 rejects empty required fields and invalid email/phone', () => {
  const emptyErrors = validateStep1(INITIAL_DRAFT);
  assert.ok(emptyErrors.fullName);
  assert.ok(emptyErrors.phone);
  assert.ok(emptyErrors.contactMethod);
  assert.equal(emptyErrors.email, undefined);

  const invalidErrors = validateStep1({
    ...INITIAL_DRAFT,
    fullName: 'A',
    phone: '123',
    email: 'not-an-email',
    contactMethod: 'WhatsApp',
  });
  assert.ok(invalidErrors.fullName);
  assert.ok(invalidErrors.phone);
  assert.ok(invalidErrors.email);
  assert.equal(invalidErrors.contactMethod, undefined);

  const validErrors = validateStep1({
    ...INITIAL_DRAFT,
    fullName: 'Rohan Deshmukh',
    phone: '+91 98200 12345',
    email: 'rohan@example.com',
    contactMethod: 'WhatsApp',
  });
  assert.deepEqual(validErrors, {});
});

test('validateStep2 requires Tattoo or Piercing selection', () => {
  assert.ok(validateStep2(INITIAL_DRAFT).service);
  assert.deepEqual(validateStep2({ ...INITIAL_DRAFT, service: 'Tattoo' }), {});
  assert.deepEqual(validateStep2({ ...INITIAL_DRAFT, service: 'Piercing' }), {});
});

test('validateStep3 validates Tattoo and Piercing branches separately', () => {
  const tattooMissing = validateStep3({ ...INITIAL_DRAFT, service: 'Tattoo' });
  assert.ok(tattooMissing.idea);
  assert.ok(tattooMissing.placement);
  assert.ok(tattooMissing.size);

  const tattooValid = validateStep3({
    ...INITIAL_DRAFT,
    service: 'Tattoo',
    idea: 'Geometric raven on forearm',
    placement: 'Forearm',
    size: '4–8 inches',
  });
  assert.deepEqual(tattooValid, {});

  const piercingMissing = validateStep3({ ...INITIAL_DRAFT, service: 'Piercing' });
  assert.ok(piercingMissing.piercingType);
  assert.equal(piercingMissing.idea, undefined);

  const piercingValid = validateStep3({
    ...INITIAL_DRAFT,
    service: 'Piercing',
    piercingType: 'Helix',
  });
  assert.deepEqual(piercingValid, {});
});

test('validateStep4 enforces future/today date and selected time slot', () => {
  const today = '2026-12-31';
  assert.ok(validateStep4(INITIAL_DRAFT, today).preferredDate);
  assert.ok(validateStep4(INITIAL_DRAFT, today).preferredTime);
  assert.ok(validateStep4({ ...INITIAL_DRAFT, preferredDate: '2026-12-30', preferredTime: '2:00 PM' }, today).preferredDate);
  assert.deepEqual(validateStep4({ ...INITIAL_DRAFT, preferredDate: '2027-01-05', preferredTime: '3:30 PM' }, today), {});
});

test('buildCalendarDays creates aligned cells with accurate past/today flags', () => {
  // January 2027 starts on a Friday (day index 5) and has 31 days
  const cells = buildCalendarDays(2027, 0, '2027-01-10');
  assert.equal(cells.slice(0, 5).every((c) => c.dayNumber === null), true);
  assert.equal(cells.length, 5 + 31);

  const day9 = cells.find((c) => c.dayNumber === 9);
  const day10 = cells.find((c) => c.dayNumber === 10);
  const day11 = cells.find((c) => c.dayNumber === 11);
  assert.equal(day9?.isPast, true);
  assert.equal(day10?.isToday, true);
  assert.equal(day10?.isPast, false);
  assert.equal(day11?.isPast, false);
});

test('formatWhatsAppMessage includes studio name and relevant service fields', () => {
  const msg = formatWhatsAppMessage(
    {
      ...INITIAL_DRAFT,
      fullName: 'Meera Kulkarni',
      phone: '9820011223',
      contactMethod: 'WhatsApp',
      service: 'Tattoo',
      idea: 'Fine-line phoenix feather',
      placement: 'Forearm',
      size: '4–8 inches',
      preferredDate: '2027-01-15',
      preferredTime: '5:00 PM',
    },
    'Iron Raven Tattoo Studio'
  );
  assert.match(msg, /Iron Raven Tattoo Studio/);
  assert.match(msg, /Meera Kulkarni/);
  assert.match(msg, /Fine-line phoenix feather/);
  assert.match(msg, /Forearm/);
  assert.match(msg, /5:00 PM/);
});

test('filterGalleryItems and getNextLightboxIndex behave predictably', () => {
  const items: TattooArtwork[] = [
    { id: '1', title: 'A', alt: 'A', category: 'Realism', placement: 'Arm', sessions: '1', src: 'a.jpg' },
    { id: '2', title: 'B', alt: 'B', category: 'Color', placement: 'Arm', sessions: '2', src: 'b.jpg' },
    { id: '3', title: 'C', alt: 'C', category: 'Realism', placement: 'Leg', sessions: '1', src: 'c.jpg' },
  ];
  assert.equal(filterGalleryItems(items, 'All').length, 3);
  assert.deepEqual(filterGalleryItems(items, 'Realism').map((i) => i.id), ['1', '3']);
  assert.equal(getNextLightboxIndex(0, -1, 3), 2);
  assert.equal(getNextLightboxIndex(2, 1, 3), 0);
  assert.equal(getNextLightboxIndex(0, 1, 0), -1);
});
