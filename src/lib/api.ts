import type {
  AppointmentFormData,
  AppointmentFormErrors,
  AppointmentRecord,
  PublicAppointmentRecord,
} from '../types/clinic';

export class ApiRequestError extends Error {
  status: number;
  fieldErrors?: AppointmentFormErrors;

  constructor(message: string, status: number, fieldErrors?: AppointmentFormErrors) {
    super(message);
    this.name = 'ApiRequestError';
    this.status = status;
    this.fieldErrors = fieldErrors;
  }
}

const API_BASE = (import.meta.env.VITE_API_BASE_URL || '').replace(/\/$/, '');

async function parseJsonSafe(response: Response): Promise<Record<string, unknown>> {
  const text = await response.text();
  if (!text) return {};
  try {
    return JSON.parse(text) as Record<string, unknown>;
  } catch {
    return {};
  }
}

export async function createAppointment(
  payload: AppointmentFormData
): Promise<AppointmentRecord> {
  let response: Response;
  try {
    response = await fetch(`${API_BASE}/api/appointments`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    });
  } catch {
    throw new ApiRequestError(
      'Unable to reach the booking server. Make sure the backend is running ("npm run dev:full").',
      0
    );
  }

  const data = await parseJsonSafe(response);
  if (!response.ok) {
    const message =
      typeof data.error === 'string'
        ? data.error
        : 'Could not save your appointment request. Please try again.';
    const fieldErrors =
      data.errors && typeof data.errors === 'object'
        ? (data.errors as AppointmentFormErrors)
        : undefined;
    throw new ApiRequestError(message, response.status, fieldErrors);
  }

  return data.appointment as AppointmentRecord;
}

export async function lookupAppointmentByReference(
  referenceCode: string
): Promise<PublicAppointmentRecord> {
  let response: Response;
  try {
    response = await fetch(
      `${API_BASE}/api/appointments/${encodeURIComponent(referenceCode.trim().toUpperCase())}`
    );
  } catch {
    throw new ApiRequestError(
      'Unable to reach the booking server. Make sure the backend is running ("npm run dev:full").',
      0
    );
  }

  const data = await parseJsonSafe(response);
  if (!response.ok) {
    const message =
      typeof data.error === 'string'
        ? data.error
        : 'Could not look up that booking reference.';
    throw new ApiRequestError(message, response.status);
  }

  return data.appointment as PublicAppointmentRecord;
}
