import { countAppointments } from './_lib/db.js';
import { jsonResponse } from './_lib/http.js';

export async function GET() {
  try {
    const appointmentsCount = await countAppointments();
    return jsonResponse({
      status: 'ok',
      service: 'SmileCare Dental Clinic API',
      database: 'neon-postgres',
      appointmentsCount,
      timestamp: new Date().toISOString(),
    });
  } catch (err) {
    console.error('[GET /api/health]', err);
    return jsonResponse(
      {
        status: 'error',
        error: 'Database connection check failed.',
      },
      500
    );
  }
}
