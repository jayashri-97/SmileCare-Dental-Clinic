export const CLINIC_SERVICES = [
  { id: 'dental-cleaning', title: 'Dental Cleaning', duration: '45 mins', tag: 'Preventive' },
  { id: 'teeth-whitening', title: 'Teeth Whitening', duration: '60 mins', tag: 'Cosmetic' },
  { id: 'root-canal-treatment', title: 'Root Canal Treatment', duration: '60–90 mins', tag: 'Restorative' },
  { id: 'dental-implants', title: 'Dental Implants', duration: 'Multi-stage', tag: 'Replacement' },
  { id: 'general-consultation', title: 'General Consultation', duration: '30 mins', tag: 'Consultation' },
];

export const ALLOWED_SERVICE_TITLES = CLINIC_SERVICES.map((service) => service.title);

export const ALLOWED_STATUSES = ['pending', 'confirmed', 'completed', 'cancelled'];
