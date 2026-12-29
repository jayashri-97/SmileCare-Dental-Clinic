import { deleteAppointment, getAppointmentByReference } from '../_lib/db.js';
import { isAuthorizedAdmin, jsonResponse } from '../_lib/http.js';
import { isValidReferenceCode } from '../_lib/validation.js';

function getPathSegment(request) {
  const url = new URL(request.url);
  const parts = url.pathname.split('/').filter(Boolean);
  return parts[parts.length - 1] || '';
}

export async function GET(request) {
  try {
    const code = decodeURIComponent(getPathSegment(request));
    if (!isValidReferenceCode(code)) {
      return jsonResponse(
        { error: 'Invalid booking reference format. Example: SC-2026-AB12C.' },
        400
      );
    }

    const appointment = await getAppointmentByReference(code);
    if (!appointment) {
      return jsonResponse({ error: 'No appointment found with that reference code.' }, 404);
    }

    return jsonResponse({ appointment });
  } catch (err) {
    console.error('[GET /api/appointments/:ref]', err);
    return jsonResponse({ error: 'Failed to look up appointment status.' }, 500);
  }
}

export async function DELETE(request) {
  try {
    if (!isAuthorizedAdmin(request)) {
      return jsonResponse(
        { error: 'Unauthorized. Set ADMIN_API_KEY and send a valid X-Admin-Key header.' },
        401
      );
    }

    const rawId = getPathSegment(request);
    if (!/^\d+$/.test(rawId)) {
      return jsonResponse({ error: 'Invalid appointment ID.' }, 400);
    }

    const id = Number(rawId);
    const deleted = await deleteAppointment(id);
    if (!deleted) {
      return jsonResponse({ error: 'Appointment not found.' }, 404);
    }

    return jsonResponse({ message: 'Appointment deleted.', id });
  } catch (err) {
    console.error('[DELETE /api/appointments/:id]', err);
    return jsonResponse({ error: 'Failed to delete appointment.' }, 500);
  }
}
