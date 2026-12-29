import {
  Clock,
  ExternalLink,
  Mail,
  MapPin,
  Navigation,
  Phone,
} from 'lucide-react';
import { CLINIC_INFO, WORKING_HOURS } from '../data/clinicData';
import { SectionHeader } from './SectionHeader';

export function ContactSection() {
  return (
    <section id="contact" className="border-t border-sky-100/80 bg-sky-50/45 py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Contact Us"
          title="Visit SmileCare Dental Clinic"
          description="Conveniently located in the Brookside Medical District with easy access and complimentary patient parking."
        />

        <div className="mt-14 grid gap-8 lg:grid-cols-12">
          {/* Contact Details Cards */}
          <div className="grid gap-5 sm:grid-cols-2 lg:col-span-7">
            {/* Address */}
            <div className="soft-card-shadow rounded-3xl border border-sky-100 bg-white p-6 transition-all duration-200 hover:-translate-y-0.5 hover:border-teal-200">
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-sky-50 text-sky-700">
                <MapPin className="h-6 w-6" aria-hidden="true" />
              </div>
              <h3 className="mt-4 font-display text-lg font-bold text-slate-900">
                Clinic Address
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">
                {CLINIC_INFO.addressLine1}
                <br />
                {CLINIC_INFO.addressLine2}
              </p>
              <a
                href={CLINIC_INFO.directionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-teal-700 transition-colors hover:text-teal-800"
              >
                Get Directions
                <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </div>

            {/* Phone */}
            <div className="soft-card-shadow rounded-3xl border border-sky-100 bg-white p-6 transition-all duration-200 hover:-translate-y-0.5 hover:border-teal-200">
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-teal-50 text-teal-700">
                <Phone className="h-6 w-6" aria-hidden="true" />
              </div>
              <h3 className="mt-4 font-display text-lg font-bold text-slate-900">
                Phone Number
              </h3>
              <p className="mt-2 text-sm text-slate-600">
                Speak directly with our friendly reception team.
              </p>
              <a
                href={CLINIC_INFO.phoneHref}
                className="mt-4 inline-block font-display text-lg font-bold text-teal-700 transition-colors hover:text-teal-800"
              >
                {CLINIC_INFO.phone}
              </a>
            </div>

            {/* Email */}
            <div className="soft-card-shadow rounded-3xl border border-sky-100 bg-white p-6 transition-all duration-200 hover:-translate-y-0.5 hover:border-teal-200">
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-sky-50 text-sky-700">
                <Mail className="h-6 w-6" aria-hidden="true" />
              </div>
              <h3 className="mt-4 font-display text-lg font-bold text-slate-900">
                Email Address
              </h3>
              <p className="mt-2 text-sm text-slate-600">
                Questions about treatments, insurance, or scheduling?
              </p>
              <a
                href={CLINIC_INFO.emailHref}
                className="mt-4 inline-block break-all text-sm font-semibold text-teal-700 transition-colors hover:text-teal-800"
              >
                {CLINIC_INFO.email}
              </a>
            </div>

            {/* Working Hours */}
            <div className="soft-card-shadow rounded-3xl border border-sky-100 bg-white p-6 transition-all duration-200 hover:-translate-y-0.5 hover:border-teal-200">
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-teal-50 text-teal-700">
                <Clock className="h-6 w-6" aria-hidden="true" />
              </div>
              <h3 className="mt-4 font-display text-lg font-bold text-slate-900">
                Working Hours
              </h3>
              <ul className="mt-3 space-y-2 text-sm">
                {WORKING_HOURS.map((slot) => (
                  <li key={slot.days} className="flex flex-wrap items-baseline justify-between gap-2">
                    <span className="font-medium text-slate-700">{slot.days}</span>
                    <span
                      className={`font-semibold ${
                        slot.hours === 'Closed' ? 'text-slate-400' : 'text-teal-700'
                      }`}
                    >
                      {slot.hours}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Styled Location & Map Card */}
          <div className="lg:col-span-5">
            <div className="soft-card-shadow flex h-full flex-col overflow-hidden rounded-3xl border border-sky-100 bg-white">
              {/* Crisp Stylized Map Graphic */}
              <div className="relative min-h-[260px] flex-1 bg-gradient-to-br from-sky-100 via-sky-50 to-teal-100/80 p-6">
                {/* Subtle street grid pattern */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 opacity-45"
                  style={{
                    backgroundImage:
                      'linear-gradient(to right, rgba(14, 165, 233, 0.22) 1px, transparent 1px), linear-gradient(to bottom, rgba(14, 165, 233, 0.22) 1px, transparent 1px)',
                    backgroundSize: '42px 42px',
                  }}
                />
                {/* Stylized road lines */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute top-1/2 -left-4 right-0 h-5 -translate-y-1/2 -rotate-6 bg-white/80 shadow-sm"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute top-0 bottom-0 left-1/2 w-5 -translate-x-1/2 rotate-12 bg-white/75 shadow-sm"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute bottom-6 left-6 h-16 w-24 rounded-2xl bg-teal-200/55"
                />

                {/* Clinic Location Pin */}
                <div className="absolute top-1/2 left-1/2 flex -translate-x-1/2 -translate-y-1/2 flex-col items-center">
                  <div className="relative flex h-14 w-14 items-center justify-center rounded-full bg-teal-600 text-white shadow-xl shadow-teal-700/30 ring-4 ring-white">
                    <MapPin className="h-7 w-7" aria-hidden="true" />
                    <span
                      aria-hidden="true"
                      className="absolute inset-0 -z-10 animate-ping rounded-full bg-teal-400/40"
                    />
                  </div>
                  <div className="mt-2.5 whitespace-nowrap rounded-xl border border-sky-100 bg-white/95 px-3.5 py-1.5 text-center shadow-md backdrop-blur-sm">
                    <p className="font-display text-xs font-bold text-slate-900">
                      {CLINIC_INFO.name}
                    </p>
                    <p className="text-[11px] text-slate-500">Suite 210 · Harborview Ave</p>
                  </div>
                </div>
              </div>

              <div className="border-t border-sky-100 p-6">
                <p className="text-sm leading-relaxed text-slate-600">
                  {CLINIC_INFO.parkingNote}
                </p>
                <a
                  href={CLINIC_INFO.directionsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-4 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-sky-900 px-5 py-3 text-sm font-semibold text-white transition-all duration-200 hover:bg-teal-700"
                >
                  <Navigation className="h-4 w-4" aria-hidden="true" />
                  Open in Google Maps
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
