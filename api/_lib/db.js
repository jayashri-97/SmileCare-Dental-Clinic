import crypto from 'node:crypto';
import { neon } from '@neondatabase/serverless';

let sqlClient = null;
let schemaReadyPromise = null;

function getSql() {
  const databaseUrl = process.env.DATABASE_URL;
  if (!databaseUrl) {
    throw new Error('DATABASE_URL environment variable is not configured.');
  }
  if (!sqlClient) {
    sqlClient = neon(databaseUrl);
  }
  return sqlClient;
}

export async function ensureSchema() {
  if (!schemaReadyPromise) {
    schemaReadyPromise = (async () => {
      const sql = getSql();
      await sql`
        CREATE TABLE IF NOT EXISTS appointments (
          id SERIAL PRIMARY KEY,
          reference_code TEXT NOT NULL UNIQUE,
          patient_name TEXT NOT NULL,
          phone_number TEXT NOT NULL,
          email TEXT NOT NULL,
          preferred_date TEXT NOT NULL,
          service TEXT NOT NULL,
          status TEXT NOT NULL DEFAULT 'pending'
            CHECK (status IN ('pending', 'confirmed', 'completed', 'cancelled')),
          created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
          updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
        )
      `;
      await sql`
        CREATE INDEX IF NOT EXISTS idx_appointments_ref
          ON appointments (reference_code)
      `;
      await sql`
        CREATE INDEX IF NOT EXISTS idx_appointments_date
          ON appointments (preferred_date)
      `;
      await sql`
        CREATE INDEX IF NOT EXISTS idx_appointments_status
          ON appointments (status)
      `;
    })().catch((err) => {
      schemaReadyPromise = null;
      throw err;
    });
  }
  await schemaReadyPromise;
}

function generateReferenceCode() {
  const year = new Date().getFullYear();
  const alphabet = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
  const bytes = crypto.randomBytes(5);
  let suffix = '';
  for (let i = 0; i < bytes.length; i += 1) {
    suffix += alphabet[bytes[i] % alphabet.length];
  }
  return `SC-${year}-${suffix}`;
}

function mapRow(row) {
  if (!row) return null;
  return {
    id: Number(row.id),
    referenceCode: row.reference_code,
    patientName: row.patient_name,
    phoneNumber: row.phone_number,
    email: row.email,
    preferredDate: row.preferred_date,
    service: row.service,
    status: row.status,
    createdAt: new Date(row.created_at).toISOString(),
    updatedAt: new Date(row.updated_at).toISOString(),
  };
}

function mapPublicRow(row) {
  if (!row) return null;
  return {
    referenceCode: row.reference_code,
    patientName: row.patient_name,
    preferredDate: row.preferred_date,
    service: row.service,
    status: row.status,
    createdAt: new Date(row.created_at).toISOString(),
    updatedAt: new Date(row.updated_at).toISOString(),
  };
}

export async function createAppointment({
  patientName,
  phoneNumber,
  email,
  preferredDate,
  service,
}) {
  await ensureSchema();
  const sql = getSql();

  for (let attempt = 0; attempt < 5; attempt += 1) {
    const referenceCode = generateReferenceCode();
    try {
      const rows = await sql`
        INSERT INTO appointments (
          reference_code,
          patient_name,
          phone_number,
          email,
          preferred_date,
          service,
          status
        ) VALUES (
          ${referenceCode},
          ${patientName},
          ${phoneNumber},
          ${email},
          ${preferredDate},
          ${service},
          'pending'
        )
        RETURNING
          id,
          reference_code,
          patient_name,
          phone_number,
          email,
          preferred_date,
          service,
          status,
          created_at,
          updated_at
      `;
      return mapRow(rows[0]);
    } catch (err) {
      if (err?.code === '23505') continue;
      throw err;
    }
  }

  throw new Error('Could not generate a unique booking reference code.');
}

export async function getAppointmentByReference(referenceCode) {
  await ensureSchema();
  const sql = getSql();
  const normalized = referenceCode.trim().toUpperCase();
  const rows = await sql`
    SELECT
      reference_code,
      patient_name,
      preferred_date,
      service,
      status,
      created_at,
      updated_at
    FROM appointments
    WHERE reference_code = ${normalized}
    LIMIT 1
  `;
  return mapPublicRow(rows[0]);
}

export async function listAppointments({ status, date } = {}) {
  await ensureSchema();
  const sql = getSql();

  let rows;
  if (status && date) {
    rows = await sql`
      SELECT id, reference_code, patient_name, phone_number, email, preferred_date, service, status, created_at, updated_at
      FROM appointments
      WHERE status = ${status} AND preferred_date = ${date}
      ORDER BY created_at DESC
    `;
  } else if (status) {
    rows = await sql`
      SELECT id, reference_code, patient_name, phone_number, email, preferred_date, service, status, created_at, updated_at
      FROM appointments
      WHERE status = ${status}
      ORDER BY created_at DESC
    `;
  } else if (date) {
    rows = await sql`
      SELECT id, reference_code, patient_name, phone_number, email, preferred_date, service, status, created_at, updated_at
      FROM appointments
      WHERE preferred_date = ${date}
      ORDER BY created_at DESC
    `;
  } else {
    rows = await sql`
      SELECT id, reference_code, patient_name, phone_number, email, preferred_date, service, status, created_at, updated_at
      FROM appointments
      ORDER BY created_at DESC
    `;
  }

  return rows.map(mapRow);
}

export async function updateAppointmentStatus(id, status) {
  await ensureSchema();
  const sql = getSql();
  const rows = await sql`
    UPDATE appointments
    SET status = ${status}, updated_at = NOW()
    WHERE id = ${id}
    RETURNING id, reference_code, patient_name, phone_number, email, preferred_date, service, status, created_at, updated_at
  `;
  return mapRow(rows[0]);
}

export async function deleteAppointment(id) {
  await ensureSchema();
  const sql = getSql();
  const rows = await sql`
    DELETE FROM appointments
    WHERE id = ${id}
    RETURNING id
  `;
  return rows.length > 0;
}

export async function countAppointments() {
  await ensureSchema();
  const sql = getSql();
  const rows = await sql`SELECT COUNT(*)::int AS count FROM appointments`;
  return Number(rows[0]?.count || 0);
}
