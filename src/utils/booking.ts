export type ServiceType = 'Tattoo' | 'Piercing' | '';

export type ContactMethod = 'WhatsApp' | 'Phone Call' | 'Email' | '';

export type MedicalDiscussion = 'Yes' | 'No' | 'Prefer to discuss privately' | '';

export type GalleryCategory = 'All' | 'Realism' | 'Blackwork' | 'Color' | 'Neo-Traditional';

export interface ConsultationDraft {
  fullName: string;
  phone: string;
  email: string;
  contactMethod: ContactMethod;
  service: ServiceType;
  idea: string;
  placement: string;
  size: string;
  piercingType: string;
  medicalDiscussion: MedicalDiscussion;
  piercingNotes: string;
  under18: boolean;
  preferredDate: string; // YYYY-MM-DD
  preferredTime: string;
}

export interface SavedEnquiry extends ConsultationDraft {
  id: string;
  createdAt: string;
}

export interface ValidationErrors {
  [field: string]: string;
}

export interface CalendarCell {
  isoDate: string | null;
  dayNumber: number | null;
  isPast: boolean;
  isToday: boolean;
}

export interface TattooArtwork {
  id: string;
  title: string;
  alt: string;
  category: Exclude<GalleryCategory, 'All'>;
  placement: string;
  sessions: string;
  src: string;
  imageClassName?: string;
}

export const INITIAL_DRAFT: ConsultationDraft = {
  fullName: '',
  phone: '',
  email: '',
  contactMethod: '',
  service: '',
  idea: '',
  placement: '',
  size: '',
  piercingType: '',
  medicalDiscussion: '',
  piercingNotes: '',
  under18: false,
  preferredDate: '',
  preferredTime: '',
};

export const TIME_SLOTS = [
  '11:00 AM',
  '12:30 PM',
  '2:00 PM',
  '3:30 PM',
  '5:00 PM',
  '6:30 PM',
] as const;

export const PLACEMENT_OPTIONS = [
  'Arm',
  'Forearm',
  'Wrist',
  'Shoulder',
  'Chest',
  'Back',
  'Neck',
  'Leg',
  'Other',
  'Not sure yet',
] as const;

export const SIZE_OPTIONS = [
  'Under 2 inches',
  '2–4 inches',
  '4–8 inches',
  'Over 8 inches',
  'Half sleeve',
  'Full sleeve',
  'Not sure yet',
] as const;

export const PIERCING_OPTIONS = [
  'Earlobe',
  'Helix',
  'Nose',
  'Septum',
  'Eyebrow',
  'Lip',
  'Navel',
  'Other',
  'Not sure yet',
] as const;

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const PHONE_DIGITS_RE = /\d/g;

export function toIsoDate(year: number, monthIndex: number, day: number): string {
  const m = String(monthIndex + 1).padStart(2, '0');
  const d = String(day).padStart(2, '0');
  return `${year}-${m}-${d}`;
}

export function getTodayIso(now: Date = new Date()): string {
  return toIsoDate(now.getFullYear(), now.getMonth(), now.getDate());
}

export function formatReadableDate(isoDate: string): string {
  if (!isoDate) return '';
  const parts = isoDate.split('-').map(Number);
  if (parts.length !== 3 || parts.some(Number.isNaN)) return isoDate;
  const [year, month, day] = parts;
  const utc = new Date(Date.UTC(year, month - 1, day));
  return new Intl.DateTimeFormat('en-IN', {
    weekday: 'short',
    day: 'numeric',
    month: 'long',
    year: 'numeric',
    timeZone: 'UTC',
  }).format(utc);
}

export function validateStep1(draft: ConsultationDraft): ValidationErrors {
  const errors: ValidationErrors = {};
  if (!draft.fullName.trim()) {
    errors.fullName = 'Please enter your full name.';
  } else if (draft.fullName.trim().length < 2) {
    errors.fullName = 'Name must be at least 2 characters.';
  }

  const digits = (draft.phone.match(PHONE_DIGITS_RE) || []).length;
  if (!draft.phone.trim()) {
    errors.phone = 'Please enter your phone number.';
  } else if (digits < 7 || digits > 15) {
    errors.phone = 'Enter a valid phone number (7–15 digits).';
  }

  if (draft.email.trim() && !EMAIL_RE.test(draft.email.trim())) {
    errors.email = 'Please enter a valid email address.';
  }

  if (!draft.contactMethod) {
    errors.contactMethod = 'Select your preferred contact method.';
  }

  return errors;
}

export function validateStep2(draft: ConsultationDraft): ValidationErrors {
  const errors: ValidationErrors = {};
  if (draft.service !== 'Tattoo' && draft.service !== 'Piercing') {
    errors.service = 'Please choose Tattoo or Piercing to continue.';
  }
  return errors;
}

export function validateStep3(draft: ConsultationDraft): ValidationErrors {
  const errors: ValidationErrors = {};
  if (draft.service === 'Tattoo') {
    if (!draft.idea.trim() || draft.idea.trim().length < 4) {
      errors.idea = 'Briefly describe your tattoo idea.';
    }
    if (!draft.placement) {
      errors.placement = 'Please select a placement.';
    }
    if (!draft.size) {
      errors.size = 'Please select an approximate size.';
    }
  } else if (draft.service === 'Piercing') {
    if (!draft.piercingType) {
      errors.piercingType = 'Please select a piercing type.';
    }
  } else {
    errors.service = 'Please choose a service first.';
  }
  return errors;
}

export function validateStep4(draft: ConsultationDraft, todayIso: string = getTodayIso()): ValidationErrors {
  const errors: ValidationErrors = {};
  if (!draft.preferredDate) {
    errors.preferredDate = 'Please select a preferred date.';
  } else if (draft.preferredDate < todayIso) {
    errors.preferredDate = 'Please select today or a future date.';
  }

  if (!draft.preferredTime) {
    errors.preferredTime = 'Please select a preferred time slot.';
  }

  return errors;
}

export function buildCalendarDays(year: number, monthIndex: number, todayIso: string = getTodayIso()): CalendarCell[] {
  const firstDayOfWeek = new Date(Date.UTC(year, monthIndex, 1)).getUTCDay();
  const daysInMonth = new Date(Date.UTC(year, monthIndex + 1, 0)).getUTCDate();
  const cells: CalendarCell[] = [];

  for (let i = 0; i < firstDayOfWeek; i += 1) {
    cells.push({ isoDate: null, dayNumber: null, isPast: false, isToday: false });
  }

  for (let day = 1; day <= daysInMonth; day += 1) {
    const iso = toIsoDate(year, monthIndex, day);
    cells.push({
      isoDate: iso,
      dayNumber: day,
      isPast: iso < todayIso,
      isToday: iso === todayIso,
    });
  }

  return cells;
}

export function formatWhatsAppMessage(draft: ConsultationDraft, studioName: string): string {
  const lines = [
    `Hi ${studioName}, I'd like to request a consultation.`,
    '',
    `Name: ${draft.fullName.trim()}`,
    `Phone: ${draft.phone.trim()}`,
  ];

  if (draft.email.trim()) {
    lines.push(`Email: ${draft.email.trim()}`);
  }
  lines.push(`Preferred Contact: ${draft.contactMethod}`);
  lines.push(`Service: ${draft.service}`);

  if (draft.service === 'Tattoo') {
    lines.push(`Idea: ${draft.idea.trim()}`);
    lines.push(`Placement: ${draft.placement}`);
    lines.push(`Approximate Size: ${draft.size}`);
  } else if (draft.service === 'Piercing') {
    lines.push(`Piercing Type: ${draft.piercingType}`);
    if (draft.medicalDiscussion) {
      lines.push(`Medical Discussion: ${draft.medicalDiscussion}`);
    }
    if (draft.piercingNotes.trim()) {
      lines.push(`Notes: ${draft.piercingNotes.trim()}`);
    }
    if (draft.under18) {
      lines.push('Client is under 18 (parent/guardian will attend).');
    }
  }

  lines.push(`Preferred Date: ${formatReadableDate(draft.preferredDate)}`);
  lines.push(`Preferred Time: ${draft.preferredTime}`);

  return lines.join('\n');
}

export function filterGalleryItems(items: TattooArtwork[], category: GalleryCategory): TattooArtwork[] {
  if (category === 'All') return items;
  return items.filter((item) => item.category === category);
}

export function getNextLightboxIndex(current: number, delta: number, total: number): number {
  if (total <= 0) return -1;
  return (current + delta + total) % total;
}
