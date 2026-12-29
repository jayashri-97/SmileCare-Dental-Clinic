import { useEffect, useState, type ChangeEvent, type FormEvent } from 'react';
import {
  AlertCircle,
  CalendarDays,
  Check,
  CheckCircle2,
  Clock,
  Copy,
  Loader2,
  Phone,
  RotateCcw,
  Search,
  ShieldCheck,
} from 'lucide-react';
import { CLINIC_INFO, SERVICE_SELECT_OPTIONS } from '../data/clinicData';
import {
  ApiRequestError,
  createAppointment,
  lookupAppointmentByReference,
} from '../lib/api';
import type {
  AppointmentFormData,
  AppointmentFormErrors,
  AppointmentRecord,
  AppointmentStatus,
  PublicAppointmentRecord,
} from '../types/clinic';

interface AppointmentSectionProps {
  selectedService: string;
  onServiceConsumed?: () => void;
}

type PanelMode = 'book' | 'lookup';

function getTodayIsoDate(): string {
  const now = new Date();
  const year = now.getFullYear();
  const month = String(now.getMonth() + 1).padStart(2, '0');
  const day = String(now.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

function validateForm(data: AppointmentFormData): AppointmentFormErrors {
  const errors: AppointmentFormErrors = {};

  if (!data.patientName.trim()) {
    errors.patientName = 'Please enter your full name.';
  } else if (data.patientName.trim().length < 2) {
    errors.patientName = 'Name must be at least 2 characters.';
  }

  const phoneDigits = data.phoneNumber.replace(/\D/g, '');
  if (!data.phoneNumber.trim()) {
    errors.phoneNumber = 'Please enter a contact phone number.';
  } else if (phoneDigits.length < 7 || phoneDigits.length > 15) {
    errors.phoneNumber = 'Please enter a valid phone number (7–15 digits).';
  }

  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!data.email.trim()) {
    errors.email = 'Please enter your email address.';
  } else if (!emailPattern.test(data.email.trim())) {
    errors.email = 'Please enter a valid email address.';
  }

  if (!data.preferredDate) {
    errors.preferredDate = 'Please choose a preferred date.';
  } else if (data.preferredDate < getTodayIsoDate()) {
    errors.preferredDate = 'Please choose today or a future date.';
  }

  if (!data.service) {
    errors.service = 'Please select a dental service.';
  }

  return errors;
}

function formatReadableDate(isoDate: string): string {
  if (!isoDate) return '';
  const [year, month, day] = isoDate.split('-').map(Number);
  const date = new Date(year, month - 1, day);
  return date.toLocaleDateString('en-US', {
    weekday: 'long',
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });
}

const STATUS_META: Record<AppointmentStatus, { label: string; badgeClass: string }> = {
  pending: {
    label: 'Pending Confirmation',
    badgeClass: 'border-amber-200 bg-amber-50 text-amber-800',
  },
  confirmed: {
    label: 'Confirmed',
    badgeClass: 'border-teal-200 bg-teal-50 text-teal-800',
  },
  completed: {
    label: 'Completed',
    badgeClass: 'border-sky-200 bg-sky-50 text-sky-800',
  },
  cancelled: {
    label: 'Cancelled',
    badgeClass: 'border-rose-200 bg-rose-50 text-rose-800',
  },
};

const INITIAL_FORM_DATA: AppointmentFormData = {
  patientName: '',
  phoneNumber: '',
  email: '',
  preferredDate: '',
  service: 'Dental Cleaning',
};

export function AppointmentSection({
  selectedService,
  onServiceConsumed,
}: AppointmentSectionProps) {
  const [panelMode, setPanelMode] = useState<PanelMode>('book');

  // Booking form state
  const [formData, setFormData] = useState<AppointmentFormData>(INITIAL_FORM_DATA);
  const [errors, setErrors] = useState<AppointmentFormErrors>({});
  const [touched, setTouched] = useState<Partial<Record<keyof AppointmentFormData, boolean>>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string>('');
  const [submittedBooking, setSubmittedBooking] = useState<AppointmentRecord | null>(null);
  const [copiedRef, setCopiedRef] = useState(false);

  // Status lookup state
  const [lookupCode, setLookupCode] = useState('');
  const [isLookingUp, setIsLookingUp] = useState(false);
  const [lookupError, setLookupError] = useState('');
  const [lookupResult, setLookupResult] = useState<PublicAppointmentRecord | null>(null);

  useEffect(() => {
    if (selectedService && SERVICE_SELECT_OPTIONS.includes(selectedService)) {
      setPanelMode('book');
      setSubmittedBooking(null);
      setSubmitError('');
      setFormData((prev) => ({ ...prev, service: selectedService }));
      setErrors((prev) => ({ ...prev, service: undefined }));
      onServiceConsumed?.();
    }
  }, [selectedService, onServiceConsumed]);

  const handleChange = (e: ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    const field = name as keyof AppointmentFormData;
    const updated = { ...formData, [field]: value };
    setFormData(updated);
    if (submitError) setSubmitError('');

    if (touched[field]) {
      const nextErrors = validateForm(updated);
      setErrors((prev) => ({ ...prev, [field]: nextErrors[field] }));
    }
  };

  const handleBlur = (field: keyof AppointmentFormData) => {
    setTouched((prev) => ({ ...prev, [field]: true }));
    const nextErrors = validateForm(formData);
    setErrors((prev) => ({ ...prev, [field]: nextErrors[field] }));
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSubmitError('');

    const validationErrors = validateForm(formData);
    setErrors(validationErrors);
    setTouched({
      patientName: true,
      phoneNumber: true,
      email: true,
      preferredDate: true,
      service: true,
    });

    if (Object.keys(validationErrors).length > 0) {
      return;
    }

    setIsSubmitting(true);
    try {
      const saved = await createAppointment({
        ...formData,
        patientName: formData.patientName.trim(),
        phoneNumber: formData.phoneNumber.trim(),
        email: formData.email.trim(),
      });
      setSubmittedBooking(saved);
      setCopiedRef(false);
    } catch (error) {
      if (error instanceof ApiRequestError) {
        if (error.fieldErrors) {
          setErrors((prev) => ({ ...prev, ...error.fieldErrors }));
        }
        setSubmitError(error.message);
      } else {
        setSubmitError('An unexpected error occurred while saving your booking.');
      }
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleCopyReference = async (code: string) => {
    try {
      await navigator.clipboard.writeText(code);
      setCopiedRef(true);
      window.setTimeout(() => setCopiedRef(false), 2000);
    } catch {
      setCopiedRef(false);
    }
  };

  const handleReset = () => {
    setSubmittedBooking(null);
    setSubmitError('');
    setFormData(INITIAL_FORM_DATA);
    setErrors({});
    setTouched({});
    setCopiedRef(false);
  };

  const handleLookupSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLookupError('');
    setLookupResult(null);

    const trimmed = lookupCode.trim().toUpperCase();
    if (!trimmed) {
      setLookupError('Please enter your booking reference code (e.g., SC-2026-AB12C).');
      return;
    }

    setIsLookingUp(true);
    try {
      const record = await lookupAppointmentByReference(trimmed);
      setLookupResult(record);
    } catch (error) {
      if (error instanceof ApiRequestError) {
        setLookupError(error.message);
      } else {
        setLookupError('Unable to check booking status right now.');
      }
    } finally {
      setIsLookingUp(false);
    }
  };

  const minDate = getTodayIsoDate();

  const fieldClass = (field: keyof AppointmentFormData) =>
    `w-full rounded-xl border bg-white px-4 py-3 text-sm text-slate-900 placeholder:text-slate-400 transition-all duration-200 focus:outline-none focus:ring-4 disabled:bg-slate-50 disabled:text-slate-500 ${
      errors[field]
        ? 'border-rose-300 focus:border-rose-500 focus:ring-rose-100'
        : 'border-sky-200/90 hover:border-teal-300 focus:border-teal-500 focus:ring-teal-100'
    }`;

  return (
    <section id="appointment" className="bg-white py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="overflow-hidden rounded-[2rem] border border-sky-100 bg-gradient-to-br from-sky-50/90 via-white to-teal-50/75 shadow-xl shadow-sky-900/8">
          <div className="grid lg:grid-cols-12">
            {/* Left Info Panel */}
            <div className="relative flex flex-col justify-between bg-gradient-to-br from-teal-700 via-teal-600 to-sky-700 p-8 text-white sm:p-10 lg:col-span-5 lg:p-12">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -top-20 -right-20 h-60 w-60 rounded-full bg-white/10 blur-2xl"
              />
              <div className="relative">
                <span className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/15 px-3.5 py-1 text-xs font-semibold tracking-wider uppercase backdrop-blur-sm">
                  Book Appointment
                </span>
                <h2 className="mt-5 font-display text-3xl font-bold leading-tight tracking-tight sm:text-4xl">
                  Ready for a Brighter, Healthier Smile?
                </h2>
                <p className="mt-4 text-sm leading-relaxed text-teal-50/95 sm:text-base">
                  Reserve your preferred date and treatment in under a minute. Every request is
                  saved directly to our clinic system and receives a unique booking reference.
                </p>

                <ul className="mt-8 space-y-4 text-sm text-teal-50">
                  <li className="flex items-start gap-3">
                    <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-white/15">
                      <Clock className="h-4 w-4" aria-hidden="true" />
                    </div>
                    <div>
                      <p className="font-semibold text-white">Quick Confirmation</p>
                      <p className="text-xs text-teal-100">
                        Confirmed within 2 business hours via phone or email
                      </p>
                    </div>
                  </li>
                  <li className="flex items-start gap-3">
                    <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-white/15">
                      <ShieldCheck className="h-4 w-4" aria-hidden="true" />
                    </div>
                    <div>
                      <p className="font-semibold text-white">Instant Reference Tracking</p>
                      <p className="text-xs text-teal-100">
                        Check your appointment status anytime using your reference code
                      </p>
                    </div>
                  </li>
                </ul>
              </div>

              <div className="relative mt-10 rounded-2xl border border-white/20 bg-white/10 p-5 backdrop-blur-sm">
                <p className="text-xs font-medium tracking-wide text-teal-100 uppercase">
                  Prefer to call directly?
                </p>
                <a
                  href={CLINIC_INFO.phoneHref}
                  className="mt-1.5 inline-flex items-center gap-2 font-display text-xl font-bold text-white transition-opacity hover:opacity-90"
                >
                  <Phone className="h-5 w-5" aria-hidden="true" />
                  {CLINIC_INFO.phone}
                </a>
                <p className="mt-1 text-xs text-teal-100/90">
                  Mon–Fri 8:30 AM – 6:30 PM · Sat 9:00 AM – 3:00 PM
                </p>
              </div>
            </div>

            {/* Right Panel: Mode Tabs + Form / Status Lookup */}
            <div className="p-8 sm:p-10 lg:col-span-7 lg:p-12">
              <div
                role="tablist"
                aria-label="Appointment options"
                className="mb-7 inline-flex w-full rounded-xl border border-sky-100 bg-sky-50/75 p-1 sm:w-auto"
              >
                <button
                  type="button"
                  role="tab"
                  aria-selected={panelMode === 'book'}
                  onClick={() => setPanelMode('book')}
                  className={`flex flex-1 items-center justify-center gap-2 rounded-lg px-4 py-2 text-sm font-semibold transition-all sm:flex-none ${
                    panelMode === 'book'
                      ? 'bg-white text-teal-700 shadow-sm'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  <CalendarDays className="h-4 w-4" aria-hidden="true" />
                  Book Appointment
                </button>
                <button
                  type="button"
                  role="tab"
                  aria-selected={panelMode === 'lookup'}
                  onClick={() => setPanelMode('lookup')}
                  className={`flex flex-1 items-center justify-center gap-2 rounded-lg px-4 py-2 text-sm font-semibold transition-all sm:flex-none ${
                    panelMode === 'lookup'
                      ? 'bg-white text-teal-700 shadow-sm'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  <Search className="h-4 w-4" aria-hidden="true" />
                  Check Status
                </button>
              </div>

              {panelMode === 'lookup' ? (
                <div className="space-y-6">
                  <div>
                    <h3 className="font-display text-2xl font-bold text-slate-900">
                      Check Appointment Status
                    </h3>
                    <p className="mt-1 text-sm text-slate-600">
                      Enter the booking reference code you received after submitting your request.
                    </p>
                  </div>

                  <form onSubmit={handleLookupSubmit} noValidate className="flex flex-col gap-3 sm:flex-row">
                    <label htmlFor="referenceCodeLookup" className="sr-only">
                      Booking Reference Code
                    </label>
                    <input
                      id="referenceCodeLookup"
                      type="text"
                      placeholder="e.g., SC-2026-AB12C"
                      value={lookupCode}
                      onChange={(e) => {
                        setLookupCode(e.target.value);
                        if (lookupError) setLookupError('');
                      }}
                      className="flex-1 rounded-xl border border-sky-200/90 bg-white px-4 py-3 text-sm font-mono uppercase tracking-wider text-slate-900 placeholder:font-sans placeholder:normal-case placeholder:tracking-normal placeholder:text-slate-400 transition-all focus:border-teal-500 focus:outline-none focus:ring-4 focus:ring-teal-100"
                    />
                    <button
                      type="submit"
                      disabled={isLookingUp}
                      className="inline-flex items-center justify-center gap-2 rounded-xl bg-teal-600 px-6 py-3 text-sm font-semibold text-white shadow-md shadow-teal-600/20 transition-all hover:bg-teal-700 disabled:cursor-not-allowed disabled:opacity-70"
                    >
                      {isLookingUp ? (
                        <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                      ) : (
                        <Search className="h-4 w-4" aria-hidden="true" />
                      )}
                      {isLookingUp ? 'Searching…' : 'Check Status'}
                    </button>
                  </form>

                  {lookupError && (
                    <div
                      role="alert"
                      className="flex items-start gap-2.5 rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-700"
                    >
                      <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
                      <span>{lookupError}</span>
                    </div>
                  )}

                  {lookupResult && (
                    <div
                      role="status"
                      aria-live="polite"
                      className="rounded-2xl border border-teal-200 bg-teal-50/45 p-6"
                    >
                      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-teal-100 pb-4">
                        <div>
                          <p className="text-xs font-medium text-slate-500 uppercase tracking-wide">
                            Booking Reference
                          </p>
                          <p className="mt-0.5 font-mono text-lg font-bold text-slate-900">
                            {lookupResult.referenceCode}
                          </p>
                        </div>
                        <span
                          className={`inline-flex items-center rounded-full border px-3 py-1 text-xs font-semibold ${STATUS_META[lookupResult.status].badgeClass}`}
                        >
                          {STATUS_META[lookupResult.status].label}
                        </span>
                      </div>

                      <dl className="mt-4 grid gap-3 text-sm sm:grid-cols-2">
                        <div>
                          <dt className="text-slate-500">Patient Name</dt>
                          <dd className="font-semibold text-slate-900">
                            {lookupResult.patientName}
                          </dd>
                        </div>
                        <div>
                          <dt className="text-slate-500">Service</dt>
                          <dd className="font-semibold text-teal-700">{lookupResult.service}</dd>
                        </div>
                        <div className="sm:col-span-2">
                          <dt className="text-slate-500">Preferred Date</dt>
                          <dd className="font-semibold text-slate-900">
                            {formatReadableDate(lookupResult.preferredDate)}
                          </dd>
                        </div>
                      </dl>
                    </div>
                  )}
                </div>
              ) : submittedBooking ? (
                <div
                  role="status"
                  aria-live="polite"
                  className="flex flex-col items-center justify-center rounded-2xl border border-teal-200 bg-teal-50/50 p-7 text-center sm:p-8"
                >
                  <div className="flex h-16 w-16 items-center justify-center rounded-full bg-teal-600 text-white shadow-lg shadow-teal-600/25">
                    <CheckCircle2 className="h-9 w-9" aria-hidden="true" />
                  </div>
                  <h3 className="mt-5 font-display text-2xl font-bold text-slate-900">
                    Appointment Request Saved
                  </h3>
                  <p className="mt-2 max-w-md text-sm leading-relaxed text-slate-600">
                    Thank you,{' '}
                    <span className="font-semibold text-slate-900">
                      {submittedBooking.patientName}
                    </span>
                    ! Your appointment has been recorded in our system. Save your reference code
                    below to check your status anytime.
                  </p>

                  {/* Reference Code Box */}
                  <div className="mt-5 flex items-center gap-3 rounded-xl border border-teal-200 bg-white px-4 py-2.5 shadow-sm">
                    <span className="text-xs font-medium text-slate-500 uppercase">Ref:</span>
                    <span className="font-mono text-base font-bold tracking-wider text-teal-700">
                      {submittedBooking.referenceCode}
                    </span>
                    <button
                      type="button"
                      onClick={() => handleCopyReference(submittedBooking.referenceCode)}
                      aria-label="Copy booking reference code"
                      className="inline-flex items-center gap-1 rounded-lg border border-sky-100 bg-sky-50 px-2.5 py-1 text-xs font-semibold text-sky-800 transition-colors hover:bg-teal-600 hover:text-white hover:border-teal-600"
                    >
                      {copiedRef ? (
                        <>
                          <Check className="h-3.5 w-3.5" aria-hidden="true" />
                          Copied
                        </>
                      ) : (
                        <>
                          <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                          Copy
                        </>
                      )}
                    </button>
                  </div>

                  <dl className="mt-5 w-full max-w-md space-y-2.5 rounded-2xl border border-teal-100 bg-white p-5 text-left text-sm shadow-sm">
                    <div className="flex items-center justify-between gap-4">
                      <dt className="text-slate-500">Status</dt>
                      <dd>
                        <span
                          className={`inline-flex rounded-full border px-2.5 py-0.5 text-xs font-semibold ${STATUS_META[submittedBooking.status].badgeClass}`}
                        >
                          {STATUS_META[submittedBooking.status].label}
                        </span>
                      </dd>
                    </div>
                    <div className="flex justify-between gap-4">
                      <dt className="text-slate-500">Service</dt>
                      <dd className="font-semibold text-teal-700">{submittedBooking.service}</dd>
                    </div>
                    <div className="flex justify-between gap-4">
                      <dt className="text-slate-500">Preferred Date</dt>
                      <dd className="font-semibold text-slate-900">
                        {formatReadableDate(submittedBooking.preferredDate)}
                      </dd>
                    </div>
                    <div className="flex justify-between gap-4">
                      <dt className="text-slate-500">Phone</dt>
                      <dd className="font-medium text-slate-900">{submittedBooking.phoneNumber}</dd>
                    </div>
                    <div className="flex justify-between gap-4">
                      <dt className="text-slate-500">Email</dt>
                      <dd className="truncate font-medium text-slate-900">
                        {submittedBooking.email}
                      </dd>
                    </div>
                  </dl>

                  <button
                    type="button"
                    onClick={handleReset}
                    className="mt-7 inline-flex items-center gap-2 rounded-xl border border-teal-200 bg-white px-5 py-2.5 text-sm font-semibold text-teal-700 transition-colors hover:border-teal-600 hover:bg-teal-600 hover:text-white"
                  >
                    <RotateCcw className="h-4 w-4" aria-hidden="true" />
                    Book Another Appointment
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-5">
                  <div>
                    <h3 className="font-display text-2xl font-bold text-slate-900">
                      Request Your Visit
                    </h3>
                    <p className="mt-1 text-sm text-slate-600">
                      All fields are required so our team can prepare your visit accurately.
                    </p>
                  </div>

                  {submitError && (
                    <div
                      role="alert"
                      className="flex items-start gap-2.5 rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-700"
                    >
                      <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
                      <span>{submitError}</span>
                    </div>
                  )}

                  <div className="grid gap-5 sm:grid-cols-2">
                    {/* Patient Name */}
                    <div className="sm:col-span-2">
                      <label
                        htmlFor="patientName"
                        className="mb-1.5 block text-sm font-semibold text-slate-700"
                      >
                        Patient Name
                      </label>
                      <input
                        id="patientName"
                        name="patientName"
                        type="text"
                        autoComplete="name"
                        placeholder="e.g., Sarah Johnson"
                        value={formData.patientName}
                        onChange={handleChange}
                        onBlur={() => handleBlur('patientName')}
                        disabled={isSubmitting}
                        aria-invalid={Boolean(errors.patientName)}
                        aria-describedby={errors.patientName ? 'patientName-error' : undefined}
                        className={fieldClass('patientName')}
                      />
                      {errors.patientName && (
                        <p
                          id="patientName-error"
                          className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-rose-600"
                        >
                          <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                          {errors.patientName}
                        </p>
                      )}
                    </div>

                    {/* Phone Number */}
                    <div>
                      <label
                        htmlFor="phoneNumber"
                        className="mb-1.5 block text-sm font-semibold text-slate-700"
                      >
                        Phone Number
                      </label>
                      <input
                        id="phoneNumber"
                        name="phoneNumber"
                        type="tel"
                        autoComplete="tel"
                        placeholder="(555) 123-4567"
                        value={formData.phoneNumber}
                        onChange={handleChange}
                        onBlur={() => handleBlur('phoneNumber')}
                        disabled={isSubmitting}
                        aria-invalid={Boolean(errors.phoneNumber)}
                        aria-describedby={errors.phoneNumber ? 'phoneNumber-error' : undefined}
                        className={fieldClass('phoneNumber')}
                      />
                      {errors.phoneNumber && (
                        <p
                          id="phoneNumber-error"
                          className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-rose-600"
                        >
                          <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                          {errors.phoneNumber}
                        </p>
                      )}
                    </div>

                    {/* Email */}
                    <div>
                      <label
                        htmlFor="email"
                        className="mb-1.5 block text-sm font-semibold text-slate-700"
                      >
                        Email Address
                      </label>
                      <input
                        id="email"
                        name="email"
                        type="email"
                        autoComplete="email"
                        placeholder="you@example.com"
                        value={formData.email}
                        onChange={handleChange}
                        onBlur={() => handleBlur('email')}
                        disabled={isSubmitting}
                        aria-invalid={Boolean(errors.email)}
                        aria-describedby={errors.email ? 'email-error' : undefined}
                        className={fieldClass('email')}
                      />
                      {errors.email && (
                        <p
                          id="email-error"
                          className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-rose-600"
                        >
                          <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                          {errors.email}
                        </p>
                      )}
                    </div>

                    {/* Preferred Date */}
                    <div>
                      <label
                        htmlFor="preferredDate"
                        className="mb-1.5 block text-sm font-semibold text-slate-700"
                      >
                        Preferred Date
                      </label>
                      <input
                        id="preferredDate"
                        name="preferredDate"
                        type="date"
                        min={minDate}
                        value={formData.preferredDate}
                        onChange={handleChange}
                        onBlur={() => handleBlur('preferredDate')}
                        disabled={isSubmitting}
                        aria-invalid={Boolean(errors.preferredDate)}
                        aria-describedby={errors.preferredDate ? 'preferredDate-error' : undefined}
                        className={fieldClass('preferredDate')}
                      />
                      {errors.preferredDate && (
                        <p
                          id="preferredDate-error"
                          className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-rose-600"
                        >
                          <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                          {errors.preferredDate}
                        </p>
                      )}
                    </div>

                    {/* Service Selection */}
                    <div>
                      <label
                        htmlFor="service"
                        className="mb-1.5 block text-sm font-semibold text-slate-700"
                      >
                        Select Service
                      </label>
                      <select
                        id="service"
                        name="service"
                        value={formData.service}
                        onChange={handleChange}
                        onBlur={() => handleBlur('service')}
                        disabled={isSubmitting}
                        aria-invalid={Boolean(errors.service)}
                        aria-describedby={errors.service ? 'service-error' : undefined}
                        className={fieldClass('service')}
                      >
                        {SERVICE_SELECT_OPTIONS.map((option) => (
                          <option key={option} value={option}>
                            {option}
                          </option>
                        ))}
                      </select>
                      {errors.service && (
                        <p
                          id="service-error"
                          className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-rose-600"
                        >
                          <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                          {errors.service}
                        </p>
                      )}
                    </div>
                  </div>

                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="inline-flex w-full items-center justify-center gap-2.5 rounded-xl bg-teal-600 px-6 py-3.5 text-base font-semibold text-white shadow-lg shadow-teal-600/20 transition-all duration-200 hover:-translate-y-0.5 hover:bg-teal-700 hover:shadow-xl hover:shadow-teal-600/25 focus:outline-none focus-visible:ring-2 focus-visible:ring-teal-500 focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-75 disabled:hover:translate-y-0"
                  >
                    {isSubmitting ? (
                      <>
                        <Loader2 className="h-5 w-5 animate-spin" aria-hidden="true" />
                        Saving Appointment Request…
                      </>
                    ) : (
                      <>
                        <CalendarDays className="h-5 w-5" aria-hidden="true" />
                        Confirm Appointment Request
                      </>
                    )}
                  </button>
                  <p className="text-center text-xs text-slate-500">
                    Your booking request is securely stored with a unique reference code.
                  </p>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
