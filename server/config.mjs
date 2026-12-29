import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

export const ROOT_DIR = path.resolve(__dirname, '..');
export const DIST_DIR = path.join(ROOT_DIR, 'dist');
export const DATA_DIR = path.join(__dirname, 'data');

export const PORT = Number(process.env.PORT || 3001);
export const DB_PATH = process.env.DB_PATH || path.join(DATA_DIR, 'smilecare.db');
export const ADMIN_API_KEY = process.env.ADMIN_API_KEY || '';
export const ALLOWED_ORIGINS = (
  process.env.ALLOWED_ORIGINS || 'http://localhost:5173,http://127.0.0.1:5173'
)
  .split(',')
  .map((origin) => origin.trim())
  .filter(Boolean);

export const CLINIC_SERVICES = [
  { id: 'dental-cleaning', title: 'Dental Cleaning', duration: '45 mins', tag: 'Preventive' },
  { id: 'teeth-whitening', title: 'Teeth Whitening', duration: '60 mins', tag: 'Cosmetic' },
  { id: 'root-canal-treatment', title: 'Root Canal Treatment', duration: '60–90 mins', tag: 'Restorative' },
  { id: 'dental-implants', title: 'Dental Implants', duration: 'Multi-stage', tag: 'Replacement' },
  { id: 'general-consultation', title: 'General Consultation', duration: '30 mins', tag: 'Consultation' },
];

export const ALLOWED_SERVICE_TITLES = CLINIC_SERVICES.map((service) => service.title);

export const ALLOWED_STATUSES = ['pending', 'confirmed', 'completed', 'cancelled'];
