import { updateAppointmentStatus } from '../../_lib/db.js';
import { isAuthorizedAdmin, jsonResponse, parseJsonRequest } from '../../_lib/http.js';
import { isValidStatus } from '../../_lib/validation.js';

function getIdFromPath(request) {
  const url = new URL(request.url);
  const parts = url.pathname.split('/').filter(Boolean);
  // /api/appointments/:id/status -> parts[parts.length - 2]
  return parts[parts.length - 2] || '';
}

export async function PATCH(request) {
  try {
    if (!isAuthorizedAdmin(request)) {
      return jsonResponse(
        { error: 'Unauthorized. Set ADMIN_API_KEY and send a valid X-Admin-Key header.' },
        401
      );
    }

    const rawId = getIdFromPath(request);
    if (!/^\d+$/.test(rawId)) {
      return jsonResponse({ error: 'Invalid appointment ID.' }, 400);
    }

    const parsed = await parseJsonRequest(request);
    if (!parsed.ok) {
      return jsonResponse({ error: parsed.error }, 400);
    }

    if (!isValidStatus(parsed.data?.status)) {
      return jsonResponse(
        { error: 'Status must be one of: pending, confirmed, completed, cancelled.' },
        400
      );
    }

    const updated = await updateAppointmentStatus(Number(rawId), parsed.data.status);
    if (!updated) {
      return jsonResponse({ error: 'Appointment not found.' }, 404);
    }

    return jsonResponse({ message: 'Appointment status updated.', appointment: updated });
  } catch (err) {
    console.error('[PATCH /api/appointments/:id/status]', err);
    return jsonResponse({ error: 'Failed to update appointment status.' }, 500);
  }
}
