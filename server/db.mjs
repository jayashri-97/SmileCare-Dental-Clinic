import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import { DatabaseSync } from 'node:sqlite';
import { DB_PATH } from './config.mjs';

let dbInstance = null;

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

export function getDb() {
  if (dbInstance) return dbInstance;

  fs.mkdirSync(path.dirname(DB_PATH), { recursive: true });
  const db = new DatabaseSync(DB_PATH);

  db.exec(`
    PRAGMA journal_mode = WAL;
    PRAGMA foreign_keys = ON;

    CREATE TABLE IF NOT EXISTS appointments (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      reference_code TEXT NOT NULL UNIQUE,
      patient_name TEXT NOT NULL,
      phone_number TEXT NOT NULL,
      email TEXT NOT NULL,
      preferred_date TEXT NOT NULL,
      service TEXT NOT NULL,
      status TEXT NOT NULL DEFAULT 'pending'
        CHECK (status IN ('pending', 'confirmed', 'completed', 'cancelled')),
      created_at TEXT NOT NULL,
      updated_at TEXT NOT NULL
    );

    CREATE INDEX IF NOT EXISTS idx_appointments_ref
      ON appointments (reference_code);
    CREATE INDEX IF NOT EXISTS idx_appointments_date
      ON appointments (preferred_date);
    CREATE INDEX IF NOT EXISTS idx_appointments_status
      ON appointments (status);
  `);

  dbInstance = db;
  return db;
}

function mapRow(row) {
  if (!row) return null;
  return {
    id: row.id,
    referenceCode: row.reference_code,
    patientName: row.patient_name,
    phoneNumber: row.phone_number,
    email: row.email,
    preferredDate: row.preferred_date,
    service: row.service,
    status: row.status,
    createdAt: row.created_at,
    updatedAt: row.updated_at,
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
    createdAt: row.created_at,
    updatedAt: row.updated_at,
  };
}

export function createAppointment({ patientName, phoneNumber, email, preferredDate, service }) {
  const db = getDb();
  const now = new Date().toISOString();

  let referenceCode = generateReferenceCode();
  const checkStmt = db.prepare('SELECT 1 FROM appointments WHERE reference_code = ?');
  while (checkStmt.get(referenceCode)) {
    referenceCode = generateReferenceCode();
  }

  const insertStmt = db.prepare(`
    INSERT INTO appointments (
      reference_code,
      patient_name,
      phone_number,
      email,
      preferred_date,
      service,
      status,
      created_at,
      updated_at
    ) VALUES (?, ?, ?, ?, ?, ?, 'pending', ?, ?)
  `);

  const result = insertStmt.run(
    referenceCode,
    patientName,
    phoneNumber,
    email,
    preferredDate,
    service,
    now,
    now
  );

  const created = db
    .prepare('SELECT * FROM appointments WHERE id = ?')
    .get(Number(result.lastInsertRowid));

  return mapRow(created);
}

export function getAppointmentByReference(referenceCode) {
  const db = getDb();
  const normalized = referenceCode.trim().toUpperCase();
  const row = db
    .prepare('SELECT * FROM appointments WHERE reference_code = ?')
    .get(normalized);
  return mapPublicRow(row);
}

export function listAppointments({ status, date } = {}) {
  const db = getDb();
  const conditions = [];
  const params = [];

  if (status) {
    conditions.push('status = ?');
    params.push(status);
  }
  if (date) {
    conditions.push('preferred_date = ?');
    params.push(date);
  }

  const whereClause = conditions.length > 0 ? `WHERE ${conditions.join(' AND ')}` : '';
  const rows = db
    .prepare(`SELECT * FROM appointments ${whereClause} ORDER BY created_at DESC`)
    .all(...params);

  return rows.map(mapRow);
}

export function updateAppointmentStatus(id, status) {
  const db = getDb();
  const now = new Date().toISOString();
  const result = db
    .prepare('UPDATE appointments SET status = ?, updated_at = ? WHERE id = ?')
    .run(status, now, id);

  if (result.changes === 0) return null;

  const updated = db.prepare('SELECT * FROM appointments WHERE id = ?').get(id);
  return mapRow(updated);
}

export function deleteAppointment(id) {
  const db = getDb();
  const result = db.prepare('DELETE FROM appointments WHERE id = ?').run(id);
  return result.changes > 0;
}

export function countAppointments() {
  const db = getDb();
  const row = db.prepare('SELECT COUNT(*) AS count FROM appointments').get();
  return Number(row?.count || 0);
}
