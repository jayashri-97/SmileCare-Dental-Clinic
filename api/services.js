import { CLINIC_SERVICES } from './_lib/config.js';
import { jsonResponse } from './_lib/http.js';

export async function GET() {
  return jsonResponse({ services: CLINIC_SERVICES });
}
