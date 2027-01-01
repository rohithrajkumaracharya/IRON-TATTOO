import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Check, ChevronLeft, ChevronRight, Copy, X } from 'lucide-react';
import { STUDIO } from '../data/studioData';
import {
  INITIAL_DRAFT,
  PIERCING_OPTIONS,
  PLACEMENT_OPTIONS,
  SIZE_OPTIONS,
  TIME_SLOTS,
  buildCalendarDays,
  formatReadableDate,
  formatWhatsAppMessage,
  getTodayIso,
  validateStep1,
  validateStep2,
  validateStep3,
  validateStep4,
  type ConsultationDraft,
  type ContactMethod,
  type MedicalDiscussion,
  type SavedEnquiry,
  type ValidationErrors,
} from '../utils/booking';

interface ConsultationDrawerProps {
  open: boolean;
  onClose: () => void;
  onSaved: (enquiry: SavedEnquiry) => void;
  savedCount: number;
}

type DrawerMode = 'options' | 'form' | 'success';

const STEP_LABELS = ['Your Details', 'Service', 'Service Details', 'Preferred Time'] as const;
const STEP_HEADINGS = [
  'Tell us who you are.',
  'What are you planning?',
  'Share the details.',
  'Pick a preferred time.',
] as const;
const WEEKDAYS = ['Su', 'Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa'] as const;

export const ConsultationDrawer: React.FC<ConsultationDrawerProps> = ({
  open,
  onClose,
  onSaved,
  savedCount,
}) => {
  const [mode, setMode] = useState<DrawerMode>('options');
  const [step, setStep] = useState<number>(1);
  const [draft, setDraft] = useState<ConsultationDraft>(INITIAL_DRAFT);
  const [errors, setErrors] = useState<ValidationErrors>({});
  const [submitted, setSubmitted] = useState<SavedEnquiry | null>(null);
  const [copied, setCopied] = useState(false);

  const now = useMemo(() => new Date(), []);
  const todayIso = useMemo(() => getTodayIso(now), [now]);
  const [calYear, setCalYear] = useState(now.getFullYear());
  const [calMonth, setCalMonth] = useState(now.getMonth());

  const headingRef = useRef<HTMLHeadingElement | null>(null);

  useEffect(() => {
    if (!open) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const focusTimer = window.setTimeout(() => headingRef.current?.focus(), 60);
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      window.clearTimeout(focusTimer);
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [open, onClose]);

  const calendarCells = useMemo(
    () => buildCalendarDays(calYear, calMonth, todayIso),
    [calYear, calMonth, todayIso]
  );

  const monthLabel = useMemo(() => {
    return new Intl.DateTimeFormat('en-IN', {
      month: 'long',
      year: 'numeric',
      timeZone: 'UTC',
    }).format(new Date(Date.UTC(calYear, calMonth, 1)));
  }, [calYear, calMonth]);

  if (!open) return null;

  const resetWizard = () => {
    setMode('options');
    setStep(1);
    setDraft(INITIAL_DRAFT);
    setErrors({});
    setSubmitted(null);
    setCopied(false);
  };

  const handleClose = () => {
    onClose();
  };

  const updateField = <K extends keyof ConsultationDraft>(key: K, value: ConsultationDraft[K]) => {
    setDraft((prev) => ({ ...prev, [key]: value }));
    if (errors[key]) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[key];
        return next;
      });
    }
  };

  const handlePrevMonth = () => {
    if (calMonth === 0) {
      setCalYear((y) => y - 1);
      setCalMonth(11);
    } else {
      setCalMonth((m) => m - 1);
    }
  };

  const handleNextMonth = () => {
    if (calMonth === 11) {
      setCalYear((y) => y + 1);
      setCalMonth(0);
    } else {
      setCalMonth((m) => m + 1);
    }
  };

  const handleContinue = (e: React.FormEvent) => {
    e.preventDefault();
    let stepErrors: ValidationErrors = {};
    if (step === 1) stepErrors = validateStep1(draft);
    else if (step === 2) stepErrors = validateStep2(draft);
    else if (step === 3) stepErrors = validateStep3(draft);
    else if (step === 4) stepErrors = validateStep4(draft, todayIso);

    if (Object.keys(stepErrors).length > 0) {
      setErrors(stepErrors);
      return;
    }

    setErrors({});
    if (step < 4) {
      setStep((s) => s + 1);
      return;
    }

    const record: SavedEnquiry = {
      ...draft,
      id: `IR-${Date.now().toString(36).toUpperCase().slice(-6)}`,
      createdAt: new Date().toISOString(),
    };
    setSubmitted(record);
    onSaved(record);
    setMode('success');
  };

  const handleCopySummary = async () => {
    if (!submitted) return;
    const message = formatWhatsAppMessage(submitted, STUDIO.fullName);
    try {
      await navigator.clipboard.writeText(message);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2400);
    } catch {
      setCopied(false);
    }
  };

  const currentHeading =
    mode === 'options'
      ? 'Plan your tattoo.'
      : mode === 'success'
      ? 'Enquiry saved.'
      : STEP_HEADINGS[step - 1];

  const inputBase =
    'mt-2 w-full min-h-[46px] px-3.5 py-2.5 bg-black border border-[rgb(242_238_232/20%)] text-[#f2eee8] text-base font-normal placeholder:text-[#9c978f] focus:outline-none focus:border-[#c8102e] transition-colors';

  const summaryMessage = submitted ? formatWhatsAppMessage(submitted, STUDIO.fullName) : '';
  const whatsappUrl = `https://wa.me/${STUDIO.whatsappNumber}?text=${encodeURIComponent(
    summaryMessage || `Hi ${STUDIO.fullName}, I'd like to book a tattoo appointment.`
  )}`;

  const isCurrentMonthOrBefore =
    calYear < now.getFullYear() || (calYear === now.getFullYear() && calMonth <= now.getMonth());

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-black/75 backdrop-blur-sm fade-in"
      role="presentation"
      onClick={(e) => {
        if (e.target === e.currentTarget) handleClose();
      }}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="enquiry-heading"
        className="drawer-slide-in relative w-full max-w-[540px] h-full overflow-y-auto bg-[#0b0b0c] border-l border-[rgb(242_238_232/16%)] p-6 sm:p-8 flex flex-col"
      >
        {/* Header */}
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="eyebrow">
              {mode === 'form' ? `Step ${step} of 4` : STUDIO.shortName}
            </p>
            <h2
              id="enquiry-heading"
              ref={headingRef}
              tabIndex={-1}
              className="mt-2 text-[clamp(32px,6vw,48px)] font-extrabold tracking-[-0.04em] leading-[0.94] text-[#f2eee8] focus:outline-none"
            >
              {currentHeading}
            </h2>
          </div>

          <button
            type="button"
            onClick={handleClose}
            aria-label="Close enquiry"
            className="inline-flex items-center justify-center w-11 h-11 shrink-0 border border-[rgb(242_238_232/20%)] text-[#f2eee8] hover:border-[#c8102e] hover:text-[#c8102e] transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Mode: Options */}
        {mode === 'options' && (
          <div className="mt-8 grid gap-4">
            <button
              type="button"
              onClick={() => {
                setMode('form');
                setStep(1);
                setErrors({});
              }}
              className="grid gap-1.5 p-5 border border-[rgb(242_238_232/28%)] bg-black hover:border-[#c8102e] hover:bg-[#1a1a1c] text-left transition-colors cursor-pointer"
            >
              <strong className="text-lg sm:text-xl font-bold tracking-tight text-[#f2eee8]">
                I NEED A CONSULTATION
              </strong>
              <span className="text-sm text-[#d9d4cc]">
                Have an idea? Let’s bring your vision to life step by step.
              </span>
            </button>

            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="grid gap-1.5 p-5 border border-[rgb(242_238_232/28%)] bg-black hover:border-[#c8102e] hover:bg-[#1a1a1c] text-left transition-colors"
            >
              <strong className="text-lg sm:text-xl font-bold tracking-tight text-[#f2eee8]">
                I’M READY TO BOOK ↗
              </strong>
              <span className="text-sm text-[#d9d4cc]">
                Already know what you want? Message our desk directly on WhatsApp.
              </span>
            </a>

            {savedCount > 0 && (
              <p className="mt-4 pt-4 border-t border-[rgb(242_238_232/12%)] font-mono text-[11px] tracking-[0.14em] uppercase text-[#9c978f]">
                Saved in this browser: {savedCount}{' '}
                {savedCount === 1 ? 'consultation request' : 'consultation requests'}
              </p>
            )}

            <div className="mt-auto pt-8 border-t border-[rgb(242_238_232/12%)] text-sm text-[#9c978f] space-y-1">
              <p className="text-[#f2eee8] font-medium">{STUDIO.neighborhoodCity}</p>
              <p>{STUDIO.hours}</p>
              <p>{STUDIO.phoneDisplay}</p>
            </div>
          </div>
        )}

        {/* Mode: 4-step wizard */}
        {mode === 'form' && (
          <form onSubmit={handleContinue} noValidate className="mt-6 flex-1 flex flex-col">
            <ol
              aria-label="Consultation progress"
              className="grid grid-cols-4 gap-2 text-[11px] text-[#9c978f] mb-6"
            >
              {STEP_LABELS.map((label, idx) => {
                const index = idx + 1;
                const active = index === step;
                const done = index < step;
                return (
                  <li
                    key={label}
                    aria-current={active ? 'step' : undefined}
                    className={`border-t-2 pt-1.5 leading-tight transition-colors ${
                      active
                        ? 'border-[#c8102e] text-[#f2eee8] font-bold'
                        : done
                        ? 'border-[#f2eee8] text-[#cfcac2]'
                        : 'border-[rgb(242_238_232/22%)]'
                    }`}
                  >
                    {label}
                  </li>
                );
              })}
            </ol>

            {/* Step 1: Your Details */}
            {step === 1 && (
              <div key="step-1" className="enquiry-step-enter grid gap-4">
                <label className="block text-sm font-semibold text-[#f2eee8]">
                  Full name
                  <input
                    name="full_name"
                    type="text"
                    value={draft.fullName}
                    onChange={(e) => updateField('fullName', e.target.value)}
                    autoComplete="name"
                    maxLength={100}
                    placeholder="e.g. Rohan Deshmukh"
                    className={inputBase}
                  />
                  {errors.fullName && (
                    <span className="mt-1.5 block text-xs font-normal text-[#f87171]" role="alert">
                      {errors.fullName}
                    </span>
                  )}
                </label>

                <label className="block text-sm font-semibold text-[#f2eee8]">
                  Phone number
                  <input
                    name="phone"
                    type="tel"
                    value={draft.phone}
                    onChange={(e) => updateField('phone', e.target.value)}
                    autoComplete="tel"
                    maxLength={30}
                    placeholder="+91 98200 00000"
                    className={inputBase}
                  />
                  {errors.phone && (
                    <span className="mt-1.5 block text-xs font-normal text-[#f87171]" role="alert">
                      {errors.phone}
                    </span>
                  )}
                </label>

                <label className="block text-sm font-semibold text-[#f2eee8]">
                  Email address (optional)
                  <input
                    name="email"
                    type="email"
                    value={draft.email}
                    onChange={(e) => updateField('email', e.target.value)}
                    autoComplete="email"
                    maxLength={254}
                    placeholder="you@example.com"
                    className={inputBase}
                  />
                  {errors.email && (
                    <span className="mt-1.5 block text-xs font-normal text-[#f87171]" role="alert">
                      {errors.email}
                    </span>
                  )}
                </label>

                <label className="block text-sm font-semibold text-[#f2eee8]">
                  Preferred contact method
                  <select
                    name="contact_method"
                    value={draft.contactMethod}
                    onChange={(e) => updateField('contactMethod', e.target.value as ContactMethod)}
                    className={inputBase}
                  >
                    <option value="">Select a contact method</option>
                    <option value="WhatsApp">WhatsApp</option>
                    <option value="Phone Call">Phone Call</option>
                    <option value="Email">Email</option>
                  </select>
                  {errors.contactMethod && (
                    <span className="mt-1.5 block text-xs font-normal text-[#f87171]" role="alert">
                      {errors.contactMethod}
                    </span>
                  )}
                </label>
              </div>
            )}

            {/* Step 2: Service */}
            {step === 2 && (
              <div key="step-2" className="enquiry-step-enter grid gap-4">
                <div className="grid grid-cols-2 gap-3" role="radiogroup" aria-label="Select service">
                  {(['Tattoo', 'Piercing'] as const).map((svc) => {
                    const checked = draft.service === svc;
                    return (
                      <button
                        key={svc}
                        type="button"
                        role="radio"
                        aria-checked={checked}
                        onClick={() => updateField('service', svc)}
                        className={`min-h-[88px] p-4 border text-left transition-colors cursor-pointer ${
                          checked
                            ? 'bg-[#8e0b1e] border-[#c8102e] text-[#f2eee8]'
                            : 'bg-black border-[rgb(242_238_232/28%)] text-[#f2eee8] hover:border-[#c8102e]'
                        }`}
                      >
                        <strong className="block text-lg font-bold">{svc}</strong>
                        <span className="text-xs text-[#d9d4cc]">
                          {svc === 'Tattoo' ? 'Custom or reference ink' : 'Curated studio piercing'}
                        </span>
                      </button>
                    );
                  })}
                </div>
                {errors.service && (
                  <span className="text-xs text-[#f87171]" role="alert">
                    {errors.service}
                  </span>
                )}
              </div>
            )}

            {/* Step 3: Service Details */}
            {step === 3 && (
              <div key="step-3" className="enquiry-step-enter grid gap-4">
                {draft.service === 'Tattoo' ? (
                  <>
                    <label className="block text-sm font-semibold text-[#f2eee8]">
                      Tattoo idea
                      <textarea
                        name="idea"
                        rows={4}
                        maxLength={1200}
                        value={draft.idea}
                        onChange={(e) => updateField('idea', e.target.value)}
                        placeholder="What would you like to get tattooed? Mention style, theme, or reference."
                        className={inputBase}
                      />
                      {errors.idea && (
                        <span className="mt-1.5 block text-xs font-normal text-[#f87171]" role="alert">
                          {errors.idea}
                        </span>
                      )}
                    </label>

                    <label className="block text-sm font-semibold text-[#f2eee8]">
                      Preferred placement
                      <select
                        name="placement"
                        value={draft.placement}
                        onChange={(e) => updateField('placement', e.target.value)}
                        className={inputBase}
                      >
                        <option value="">Select a placement</option>
                        {PLACEMENT_OPTIONS.map((opt) => (
                          <option key={opt} value={opt}>
                            {opt}
                          </option>
                        ))}
                      </select>
                      {errors.placement && (
                        <span className="mt-1.5 block text-xs font-normal text-[#f87171]" role="alert">
                          {errors.placement}
                        </span>
                      )}
                    </label>

                    <label className="block text-sm font-semibold text-[#f2eee8]">
                      Approximate size
                      <select
                        name="size"
                        value={draft.size}
                        onChange={(e) => updateField('size', e.target.value)}
                        className={inputBase}
                      >
                        <option value="">Select a size</option>
                        {SIZE_OPTIONS.map((opt) => (
                          <option key={opt} value={opt}>
                            {opt}
                          </option>
                        ))}
                      </select>
                      {errors.size && (
                        <span className="mt-1.5 block text-xs font-normal text-[#f87171]" role="alert">
                          {errors.size}
                        </span>
                      )}
                    </label>
                  </>
                ) : (
                  <>
                    <label className="block text-sm font-semibold text-[#f2eee8]">
                      Piercing type
                      <select
                        name="piercing_type"
                        value={draft.piercingType}
                        onChange={(e) => updateField('piercingType', e.target.value)}
                        className={inputBase}
                      >
                        <option value="">Select a piercing type</option>
                        {PIERCING_OPTIONS.map((opt) => (
                          <option key={opt} value={opt}>
                            {opt}
                          </option>
                        ))}
                      </select>
                      {errors.piercingType && (
                        <span className="mt-1.5 block text-xs font-normal text-[#f87171]" role="alert">
                          {errors.piercingType}
                        </span>
                      )}
                    </label>

                    <label className="block text-sm font-semibold text-[#f2eee8]">
                      Medical condition to discuss before piercing? (optional)
                      <select
                        name="piercing_medical_discussion"
                        value={draft.medicalDiscussion}
                        onChange={(e) =>
                          updateField('medicalDiscussion', e.target.value as MedicalDiscussion)
                        }
                        className={inputBase}
                      >
                        <option value="">Select an answer</option>
                        <option value="Yes">Yes</option>
                        <option value="No">No</option>
                        <option value="Prefer to discuss privately">
                          Prefer to discuss privately
                        </option>
                      </select>
                    </label>

                    <label className="block text-sm font-semibold text-[#f2eee8]">
                      Piercing request (optional)
                      <textarea
                        name="piercing_notes"
                        rows={3}
                        maxLength={1200}
                        value={draft.piercingNotes}
                        onChange={(e) => updateField('piercingNotes', e.target.value)}
                        placeholder="Tell us what you’d like."
                        className={inputBase}
                      />
                      <span className="mt-1 block text-xs font-normal text-[#9c978f]">
                        Please discuss any medical details privately with the studio.
                      </span>
                    </label>

                    <div className="pt-1">
                      <label className="flex items-start gap-3 text-sm text-[#f2eee8] cursor-pointer">
                        <input
                          type="checkbox"
                          checked={draft.under18}
                          onChange={(e) => updateField('under18', e.target.checked)}
                          className="mt-0.5 w-4 h-4 accent-[#c8102e]"
                        />
                        <span>The client is under 18.</span>
                      </label>
                      <p className="mt-1 ml-7 text-xs text-[#9c978f]">
                        A parent or legal guardian must be present with a birth certificate or legal
                        proof of guardianship.
                      </p>
                    </div>
                  </>
                )}
              </div>
            )}

            {/* Step 4: Calendar & Time Slots */}
            {step === 4 && (
              <div key="step-4" className="enquiry-step-enter grid gap-5">
                <div className="p-3.5 border border-[rgb(242_238_232/16%)] bg-black">
                  <div className="grid grid-cols-[40px_1fr_40px] items-center text-center mb-3">
                    <button
                      type="button"
                      onClick={handlePrevMonth}
                      disabled={isCurrentMonthOrBefore}
                      aria-label="Previous month"
                      className="inline-flex items-center justify-center h-10 text-[#f2eee8] hover:text-[#c8102e] disabled:opacity-30 disabled:cursor-default cursor-pointer"
                    >
                      <ChevronLeft className="w-5 h-5" />
                    </button>
                    <strong className="text-sm font-bold text-[#f2eee8]" aria-live="polite">
                      {monthLabel}
                    </strong>
                    <button
                      type="button"
                      onClick={handleNextMonth}
                      aria-label="Next month"
                      className="inline-flex items-center justify-center h-10 text-[#f2eee8] hover:text-[#c8102e] cursor-pointer"
                    >
                      <ChevronRight className="w-5 h-5" />
                    </button>
                  </div>

                  <div className="grid grid-cols-7 gap-1 text-center mb-1">
                    {WEEKDAYS.map((day) => (
                      <span key={day} className="py-1 text-[11px] font-mono text-[#9c978f]">
                        {day}
                      </span>
                    ))}
                  </div>

                  <div className="grid grid-cols-7 gap-1">
                    {calendarCells.map((cell, idx) => {
                      if (!cell.isoDate || cell.dayNumber === null) {
                        return <span key={`empty-${idx}`} className="h-10" />;
                      }
                      const selected = draft.preferredDate === cell.isoDate;
                      return (
                        <button
                          key={cell.isoDate}
                          type="button"
                          disabled={cell.isPast}
                          aria-pressed={selected}
                          aria-label={`Select ${formatReadableDate(cell.isoDate)}`}
                          onClick={() => updateField('preferredDate', cell.isoDate!)}
                          className={`h-10 text-sm tabular-nums border transition-colors ${
                            selected
                              ? 'bg-[#8e0b1e] border-[#c8102e] text-white font-bold'
                              : cell.isToday
                              ? 'border-[rgb(242_238_232/40%)] text-[#f2eee8] hover:border-[#c8102e]'
                              : 'border-transparent text-[#d9d4cc] hover:border-[#c8102e]'
                          } disabled:opacity-30 disabled:hover:border-transparent disabled:cursor-default cursor-pointer`}
                        >
                          {cell.dayNumber}
                        </button>
                      );
                    })}
                  </div>
                  {errors.preferredDate && (
                    <span className="mt-2 block text-xs text-[#f87171]" role="alert">
                      {errors.preferredDate}
                    </span>
                  )}
                </div>

                <div>
                  <p className="text-sm font-semibold text-[#f2eee8] mb-2.5">Preferred time slot</p>
                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                    {TIME_SLOTS.map((slot) => {
                      const active = draft.preferredTime === slot;
                      return (
                        <button
                          key={slot}
                          type="button"
                          aria-pressed={active}
                          onClick={() => updateField('preferredTime', slot)}
                          className={`min-h-[42px] px-2 text-xs font-mono border tabular-nums transition-colors cursor-pointer ${
                            active
                              ? 'bg-[#8e0b1e] border-[#c8102e] text-white font-bold'
                              : 'bg-black border-[rgb(242_238_232/24%)] text-[#d9d4cc] hover:border-[#c8102e]'
                          }`}
                        >
                          {slot}
                        </button>
                      );
                    })}
                  </div>
                  {errors.preferredTime && (
                    <span className="mt-2 block text-xs text-[#f87171]" role="alert">
                      {errors.preferredTime}
                    </span>
                  )}
                </div>
              </div>
            )}

            {/* Wizard footer actions */}
            <div className="mt-auto pt-8 flex items-center gap-3">
              <button
                type="button"
                onClick={() => {
                  setErrors({});
                  if (step === 1) setMode('options');
                  else setStep((s) => s - 1);
                }}
                className="btn-outline"
              >
                Back
              </button>
              <button type="submit" className="btn-solid flex-1">
                {step === 4 ? 'Submit enquiry' : 'Continue'}
              </button>
            </div>
          </form>
        )}

        {/* Mode: Success */}
        {mode === 'success' && submitted && (
          <div className="mt-8 enquiry-step-enter grid gap-5">
            <p className="text-[#d9d4cc] font-light leading-relaxed">
              Thank you, <strong className="text-[#f2eee8] font-semibold">{submitted.fullName}</strong>.
              Your {submitted.service.toLowerCase()} consultation request has been saved locally with
              reference <span className="font-mono text-[#f2eee8]">{submitted.id}</span>.
            </p>

            <dl className="grid gap-3 p-4 border border-[rgb(242_238_232/16%)] bg-black text-sm">
              <div className="flex justify-between gap-4">
                <dt className="text-[#9c978f]">Service</dt>
                <dd className="text-[#f2eee8] font-medium text-right">{submitted.service}</dd>
              </div>
              {submitted.service === 'Tattoo' ? (
                <>
                  <div className="flex justify-between gap-4">
                    <dt className="text-[#9c978f]">Placement</dt>
                    <dd className="text-[#f2eee8] text-right">{submitted.placement}</dd>
                  </div>
                  <div className="flex justify-between gap-4">
                    <dt className="text-[#9c978f]">Size</dt>
                    <dd className="text-[#f2eee8] text-right">{submitted.size}</dd>
                  </div>
                </>
              ) : (
                <div className="flex justify-between gap-4">
                  <dt className="text-[#9c978f]">Piercing</dt>
                  <dd className="text-[#f2eee8] text-right">{submitted.piercingType}</dd>
                </div>
              )}
              <div className="flex justify-between gap-4">
                <dt className="text-[#9c978f]">Preferred date</dt>
                <dd className="text-[#f2eee8] text-right">
                  {formatReadableDate(submitted.preferredDate)}
                </dd>
              </div>
              <div className="flex justify-between gap-4">
                <dt className="text-[#9c978f]">Preferred time</dt>
                <dd className="text-[#f2eee8] tabular-nums text-right">{submitted.preferredTime}</dd>
              </div>
              <div className="flex justify-between gap-4">
                <dt className="text-[#9c978f]">Contact via</dt>
                <dd className="text-[#f2eee8] text-right">{submitted.contactMethod}</dd>
              </div>
            </dl>

            <div className="grid gap-3 pt-2">
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-solid w-full"
              >
                <span>Send summary on WhatsApp</span>
                <span aria-hidden="true">↗</span>
              </a>

              <button type="button" onClick={handleCopySummary} className="btn-outline w-full">
                {copied ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
                <span>{copied ? 'Summary copied' : 'Copy enquiry summary'}</span>
              </button>

              <button
                type="button"
                onClick={resetWizard}
                className="min-h-[44px] font-mono text-[11px] tracking-[0.16em] uppercase text-[#9c978f] hover:text-[#f2eee8] transition-colors cursor-pointer"
              >
                Start another request
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
