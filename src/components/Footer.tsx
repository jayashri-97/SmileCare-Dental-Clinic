import { CLINIC_INFO, DENTAL_SERVICES, NAV_ITEMS } from '../data/clinicData';
import { ClinicLogo } from './ClinicLogo';

interface FooterProps {
  onSelectService: (serviceTitle: string) => void;
}

const SOCIAL_LINKS = [
  {
    name: 'Facebook',
    href: 'https://facebook.com',
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className="h-4 w-4">
        <path d="M13.5 21v-7.5h2.5l.4-3h-2.9V8.6c0-.9.2-1.5 1.5-1.5h1.6V4.4c-.3 0-1.3-.1-2.4-.1-2.4 0-4 1.4-4 4.1v2.1H7.7v3h2.5V21h3.3Z" />
      </svg>
    ),
  },
  {
    name: 'Instagram',
    href: 'https://instagram.com',
    icon: (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
        className="h-4 w-4"
      >
        <rect x="3" y="3" width="18" height="18" rx="5" />
        <circle cx="12" cy="12" r="4" />
        <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
      </svg>
    ),
  },
  {
    name: 'LinkedIn',
    href: 'https://linkedin.com',
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className="h-4 w-4">
        <path d="M6.9 8.7H3.6V20h3.3V8.7ZM5.2 3.8a1.9 1.9 0 1 0 0 3.8 1.9 1.9 0 0 0 0-3.8ZM20.4 13.5c0-3.4-1.8-5-4.3-5a3.7 3.7 0 0 0-3.3 1.8V8.7H9.5c0 .9 0 11.3 0 11.3h3.3v-6.3c0-.3 0-.7.1-.9a1.8 1.8 0 0 1 1.7-1.2c1.2 0 1.7.9 1.7 2.2V20h3.3v-6.5h.8Z" />
      </svg>
    ),
  },
  {
    name: 'X',
    href: 'https://x.com',
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className="h-4 w-4">
        <path d="M18.2 3h3l-6.6 7.6L22.4 21h-6.1l-4.8-6.2L6.1 21H3l7.1-8.1L2.6 3h6.2l4.3 5.7L18.2 3Zm-1.1 16.2h1.7L7.9 4.7H6.1l11 14.5Z" />
      </svg>
    ),
  },
];

export function Footer({ onSelectService }: FooterProps) {
  return (
    <footer className="bg-slate-900 text-slate-300">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8 lg:py-16">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-12">
          {/* Brand Column */}
          <div className="lg:col-span-4">
            <ClinicLogo variant="dark" />
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-slate-400">
              {CLINIC_INFO.tagline} Dedicated to keeping our community healthy, confident, and
              smiling with compassionate clinical excellence.
            </p>
            <div className="mt-6 flex items-center gap-3">
              {SOCIAL_LINKS.map((social) => (
                <a
                  key={social.name}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Follow SmileCare Dental Clinic on ${social.name}`}
                  className="flex h-10 w-10 items-center justify-center rounded-xl border border-slate-700/80 bg-slate-800/80 text-slate-300 transition-all duration-200 hover:-translate-y-0.5 hover:border-teal-500 hover:bg-teal-600 hover:text-white"
                >
                  {social.icon}
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div className="lg:col-span-2">
            <h3 className="font-display text-sm font-semibold tracking-wider text-white uppercase">
              Quick Links
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              {NAV_ITEMS.map((item) => (
                <li key={item.id}>
                  <a
                    href={item.href}
                    className="text-slate-400 transition-colors hover:text-teal-300"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div className="lg:col-span-3">
            <h3 className="font-display text-sm font-semibold tracking-wider text-white uppercase">
              Our Services
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              {DENTAL_SERVICES.map((service) => (
                <li key={service.id}>
                  <a
                    href="#appointment"
                    onClick={() => onSelectService(service.title)}
                    className="text-slate-400 transition-colors hover:text-teal-300"
                  >
                    {service.title}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Summary */}
          <div className="lg:col-span-3">
            <h3 className="font-display text-sm font-semibold tracking-wider text-white uppercase">
              Contact Info
            </h3>
            <div className="mt-4 space-y-2.5 text-sm text-slate-400">
              <p>
                {CLINIC_INFO.addressLine1}
                <br />
                {CLINIC_INFO.addressLine2}
              </p>
              <p>
                <a
                  href={CLINIC_INFO.phoneHref}
                  className="transition-colors hover:text-teal-300"
                >
                  {CLINIC_INFO.phone}
                </a>
              </p>
              <p>
                <a
                  href={CLINIC_INFO.emailHref}
                  className="break-all transition-colors hover:text-teal-300"
                >
                  {CLINIC_INFO.email}
                </a>
              </p>
            </div>
          </div>
        </div>

        {/* Bottom Copyright Bar */}
        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-slate-800 pt-8 text-xs text-slate-400 sm:flex-row">
          <p>
            © {CLINIC_INFO.copyrightYear} {CLINIC_INFO.name}. All rights reserved.
          </p>
          <p className="text-slate-500">
            Fictional dental clinic website crafted for business presentation.
          </p>
        </div>
      </div>
    </footer>
  );
}
