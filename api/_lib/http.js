import crypto from 'node:crypto';

export function jsonResponse(payload, status = 200) {
  return Response.json(payload, {
    status,
    headers: {
      'Cache-Control': 'no-store',
    },
  });
}

export async function parseJsonRequest(request) {
  try {
    const body = await request.json();
    return { ok: true, data: body };
  } catch {
    return { ok: false, error: 'Invalid JSON payload.' };
  }
}

export function isAuthorizedAdmin(request) {
  const adminKey = process.env.ADMIN_API_KEY || '';
  if (!adminKey) {
    // Fail closed in serverless production deployments when ADMIN_API_KEY is not set.
    return false;
  }

  const provided = request.headers.get('x-admin-key') || '';
  const expectedBuf = Buffer.from(adminKey);
  const providedBuf = Buffer.from(provided);
  if (expectedBuf.length !== providedBuf.length) return false;
  return crypto.timingSafeEqual(expectedBuf, providedBuf);
}
