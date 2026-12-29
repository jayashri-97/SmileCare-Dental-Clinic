import type { LucideIcon } from 'lucide-react';

export interface NavItem {
  label: string;
  href: string;
  id: string;
}

export interface DentalService {
  id: string;
  title: string;
  shortDescription: string;
  duration: string;
  tag: string;
  icon: LucideIcon;
  highlights: string[];
}

export interface ClinicFeature {
  id: string;
  title: string;
  description: string;
  icon: LucideIcon;
}

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  service: string;
  rating: number;
  quote: string;
  avatar: string;
}

export interface WorkingHour {
  days: string;
  hours: string;
  note?: string;
}

export interface ClinicStat {
  value: string;
  label: string;
}

export interface AppointmentFormData {
  patientName: string;
  phoneNumber: string;
  email: string;
  preferredDate: string;
  service: string;
}

export type AppointmentFormErrors = Partial<Record<keyof AppointmentFormData, string>>;

export type AppointmentStatus = 'pending' | 'confirmed' | 'completed' | 'cancelled';

export interface AppointmentRecord extends AppointmentFormData {
  id: number;
  referenceCode: string;
  status: AppointmentStatus;
  createdAt: string;
  updatedAt: string;
}

export interface PublicAppointmentRecord {
  referenceCode: string;
  patientName: string;
  preferredDate: string;
  service: string;
  status: AppointmentStatus;
  createdAt: string;
  updatedAt: string;
}
