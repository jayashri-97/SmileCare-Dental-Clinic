import {
  Award,
  HeartHandshake,
  Microscope,
  ShieldCheck,
  Sparkles,
  Stethoscope,
  SunMedium,
  Wallet,
} from 'lucide-react';
import type {
  ClinicFeature,
  ClinicStat,
  DentalService,
  NavItem,
  Testimonial,
  WorkingHour,
} from '../types/clinic';

export const CLINIC_INFO = {
  name: 'SmileCare Dental Clinic',
  shortName: 'SmileCare',
  tagline: 'Modern, gentle dentistry for every generation.',
  phone: '(555) 234-8910',
  phoneHref: 'tel:+15552348910',
  email: 'hello@smilecaredental.example',
  emailHref: 'mailto:hello@smilecaredental.example',
  addressLine1: '420 Harborview Avenue, Suite 210',
  addressLine2: 'Brookside Medical District, Seattle, WA 98109',
  fullAddress: '420 Harborview Avenue, Suite 210, Brookside Medical District, Seattle, WA 98109',
  parkingNote: 'Free patient parking available in the Harborview Courtyard Garage.',
  directionsUrl: 'https://maps.google.com/?q=420+Harborview+Avenue+Seattle+WA+98109',
  copyrightYear: 2026,
};

export const NAV_ITEMS: NavItem[] = [
  { label: 'Home', href: '#home', id: 'home' },
  { label: 'About Us', href: '#about', id: 'about' },
  { label: 'Services', href: '#services', id: 'services' },
  { label: 'Testimonials', href: '#testimonials', id: 'testimonials' },
  { label: 'Contact Us', href: '#contact', id: 'contact' },
];

export const CLINIC_STATS: ClinicStat[] = [
  { value: '15+', label: 'Years of Trusted Care' },
  { value: '12,000+', label: 'Happy Patients Treated' },
  { value: '4.9/5', label: 'Average Patient Rating' },
  { value: '100%', label: 'Digital Diagnostics' },
];

export const ABOUT_COMMITMENTS: string[] = [
  'Evidence-based preventive and restorative treatment plans',
  'Calm, anxiety-free rooms designed around your comfort',
  'Strict hospital-grade sterilization and safety standards',
  'Transparent treatment guidance before every procedure',
];

export const DENTAL_SERVICES: DentalService[] = [
  {
    id: 'dental-cleaning',
    title: 'Dental Cleaning',
    shortDescription:
      'Thorough ultrasonic plaque removal, gentle polishing, and preventive gum checks to keep your smile healthy year-round.',
    duration: '45 mins',
    tag: 'Preventive',
    icon: ShieldCheck,
    highlights: [
      'Digital oral wellness exam',
      'Gentle tartar & stain removal',
      'Personalized home-care tips',
    ],
  },
  {
    id: 'teeth-whitening',
    title: 'Teeth Whitening',
    shortDescription:
      'Safe, dentist-supervised brightening treatments that lift years of discoloration in a single relaxing visit.',
    duration: '60 mins',
    tag: 'Cosmetic',
    icon: Sparkles,
    highlights: [
      'Up to 6 shades brighter results',
      'Low-sensitivity enamel formula',
      'Long-lasting take-home touch-up',
    ],
  },
  {
    id: 'root-canal-treatment',
    title: 'Root Canal Treatment',
    shortDescription:
      'Precise, pain-free endodontic care using rotary instruments and local comfort numbing to save your natural tooth.',
    duration: '60–90 mins',
    tag: 'Restorative',
    icon: Stethoscope,
    highlights: [
      'Comfort-first anesthesia care',
      'Microscopic precision cleaning',
      'Natural-looking protective seal',
    ],
  },
  {
    id: 'dental-implants',
    title: 'Dental Implants',
    shortDescription:
      'Durable, lifelike tooth replacements anchored securely for confident chewing, clear speech, and natural aesthetics.',
    duration: 'Multi-stage',
    tag: 'Replacement',
    icon: SunMedium,
    highlights: [
      '3D CBCT-guided placement',
      'Biocompatible titanium fixtures',
      'Custom color-matched crowns',
    ],
  },
];

export const SERVICE_SELECT_OPTIONS: string[] = [
  ...DENTAL_SERVICES.map((service) => service.title),
  'General Consultation',
];

export const WHY_CHOOSE_US: ClinicFeature[] = [
  {
    id: 'experienced-dentists',
    title: 'Experienced Dentists',
    description:
      'Board-certified clinicians with decades of combined experience in preventive, cosmetic, and restorative dentistry.',
    icon: Award,
  },
  {
    id: 'modern-technology',
    title: 'Modern Technology',
    description:
      '3D intraoral scanners, low-dose digital X-rays, and precision diagnostics ensure faster, gentler, more accurate care.',
    icon: Microscope,
  },
  {
    id: 'affordable-treatment',
    title: 'Affordable Treatment',
    description:
      'Upfront, honest pricing with flexible monthly payment options and support for most major dental insurance plans.',
    icon: Wallet,
  },
  {
    id: 'patient-friendly-care',
    title: 'Patient-Friendly Care',
    description:
      'Unhurried appointments, clear explanations, and a serene, welcoming environment that puts nervous patients at ease.',
    icon: HeartHandshake,
  },
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: 'claire-bennett',
    name: 'Claire Bennett',
    role: 'Marketing Director',
    service: 'Teeth Whitening',
    rating: 5,
    quote:
      'I used to dread dental visits, but SmileCare completely changed how I feel. The clinic feels calm and spotless, and my teeth whitening results look wonderfully natural with zero sensitivity.',
    avatar: '/images/patient-1.jpg',
  },
  {
    id: 'arjun-patel',
    name: 'Arjun Patel',
    role: 'Software Architect',
    service: 'Root Canal Treatment',
    rating: 5,
    quote:
      'I came in anxious about needing a root canal, and Dr. Maya walked me through every single step with patience. The procedure was genuinely painless, and the follow-up call made me feel truly cared for.',
    avatar: '/images/patient-2.jpg',
  },
  {
    id: 'helen-morris',
    name: 'Helen Morris',
    role: 'Retired Educator',
    service: 'Dental Implants',
    rating: 5,
    quote:
      'From my initial 3D scan to the final crown, the entire team was warm, transparent, and professional. My dental implant feels just like a natural tooth—I smile in every family photo now.',
    avatar: '/images/patient-3.jpg',
  },
];

export const WORKING_HOURS: WorkingHour[] = [
  { days: 'Monday – Friday', hours: '8:30 AM – 6:30 PM' },
  { days: 'Saturday', hours: '9:00 AM – 3:00 PM' },
  { days: 'Sunday', hours: 'Closed', note: 'Emergency line available' },
];
