import { createAppointment, listAppointments } from '../_lib/db.js';
import { isAuthorizedAdmin, jsonResponse, parseJsonRequest } from '../_lib/http.js';
import {
  isValidIsoDate,
  isValidStatus,
  validateAppointmentInput,
} from '../_lib/validation.js';

export async function POST(request) {
  try {
    const parsed = await parseJsonRequest(request);
    if (!parsed.ok) {
      return jsonResponse({ error: parsed.error }, 400);
    }

    const validation = validateAppointmentInput(parsed.data);
    if (!validation.ok) {
      return jsonResponse(
        {
          error: 'Please correct the highlighted fields.',
          errors: validation.errors,
        },
        400
      );
    }

    const appointment = await createAppointment(validation.data);
    return jsonResponse(
      {
        message: 'Appointment request saved successfully.',
        appointment,
      },
      201
    );
  } catch (err) {
    console.error('[POST /api/appointments]', err);
    return jsonResponse(
      { error: 'Unable to save your appointment right now. Please try again.' },
      500
    );
  }
}

export async function GET(request) {
  try {
    if (!isAuthorizedAdmin(request)) {
      return jsonResponse(
        { error: 'Unauthorized. Set ADMIN_API_KEY and send a valid X-Admin-Key header.' },
        401
      );
    }

    const url = new URL(request.url);
    const statusFilter = url.searchParams.get('status') || undefined;
    const dateFilter = url.searchParams.get('date') || undefined;

    if (statusFilter && !isValidStatus(statusFilter)) {
      return jsonResponse({ error: 'Invalid status filter.' }, 400);
    }
    if (dateFilter && !isValidIsoDate(dateFilter)) {
      return jsonResponse({ error: 'Invalid date filter (expected YYYY-MM-DD).' }, 400);
    }

    const appointments = await listAppointments({ status: statusFilter, date: dateFilter });
    return jsonResponse({ count: appointments.length, appointments });
  } catch (err) {
    console.error('[GET /api/appointments]', err);
    return jsonResponse({ error: 'Failed to load appointments.' }, 500);
  }
}
