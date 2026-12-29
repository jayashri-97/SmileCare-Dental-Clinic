import { ALLOWED_SERVICE_TITLES, ALLOWED_STATUSES } from './config.mjs';

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const ISO_DATE_PATTERN = /^\d{4}-\d{2}-\d{2}$/;
const REF_CODE_PATTERN = /^SC-\d{4}-[A-Z0-9]{5}$/;

export function getTodayIsoDate() {
  const now = new Date();
  const year = now.getFullYear();
  const month = String(now.getMonth() + 1).padStart(2, '0');
  const day = String(now.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

export function isValidIsoDate(value) {
  if (!ISO_DATE_PATTERN.test(value)) return false;
  const [year, month, day] = value.split('-').map(Number);
  const date = new Date(Date.UTC(year, month - 1, day));
  return (
    date.getUTCFullYear() === year &&
    date.getUTCMonth() === month - 1 &&
    date.getUTCDate() === day
  );
}

export function validateAppointmentInput(payload) {
  const errors = {};

  if (!payload || typeof payload !== 'object') {
    return {
      ok: false,
      errors: { form: 'Request body must be a valid JSON object.' },
    };
  }

  const patientName = typeof payload.patientName === 'string' ? payload.patientName.trim() : '';
  const phoneNumber = typeof payload.phoneNumber === 'string' ? payload.phoneNumber.trim() : '';
  const email = typeof payload.email === 'string' ? payload.email.trim().toLowerCase() : '';
  const preferredDate =
    typeof payload.preferredDate === 'string' ? payload.preferredDate.trim() : '';
  const service = typeof payload.service === 'string' ? payload.service.trim() : '';

  if (!patientName) {
    errors.patientName = 'Please enter your full name.';
  } else if (patientName.length < 2) {
    errors.patientName = 'Name must be at least 2 characters.';
  } else if (patientName.length > 100) {
    errors.patientName = 'Name must be 100 characters or fewer.';
  }

  const phoneDigits = phoneNumber.replace(/\D/g, '');
  if (!phoneNumber) {
    errors.phoneNumber = 'Please enter a contact phone number.';
  } else if (phoneDigits.length < 7 || phoneDigits.length > 15) {
    errors.phoneNumber = 'Please enter a valid phone number (7–15 digits).';
  }

  if (!email) {
    errors.email = 'Please enter your email address.';
  } else if (email.length > 160 || !EMAIL_PATTERN.test(email)) {
    errors.email = 'Please enter a valid email address.';
  }

  if (!preferredDate) {
    errors.preferredDate = 'Please choose a preferred date.';
  } else if (!isValidIsoDate(preferredDate)) {
    errors.preferredDate = 'Please provide a valid date (YYYY-MM-DD).';
  } else if (preferredDate < getTodayIsoDate()) {
    errors.preferredDate = 'Please choose today or a future date.';
  }

  if (!service) {
    errors.service = 'Please select a dental service.';
  } else if (!ALLOWED_SERVICE_TITLES.includes(service)) {
    errors.service = 'Please choose one of our offered dental services.';
  }

  if (Object.keys(errors).length > 0) {
    return { ok: false, errors };
  }

  return {
    ok: true,
    data: {
      patientName,
      phoneNumber,
      email,
      preferredDate,
      service,
    },
  };
}

export function isValidReferenceCode(code) {
  return typeof code === 'string' && REF_CODE_PATTERN.test(code.trim().toUpperCase());
}

export function isValidStatus(status) {
  return typeof status === 'string' && ALLOWED_STATUSES.includes(status);
}
