import { ArrowRight, Check, Clock } from 'lucide-react';
import { DENTAL_SERVICES } from '../data/clinicData';
import { SectionHeader } from './SectionHeader';

interface ServicesSectionProps {
  onSelectService: (serviceTitle: string) => void;
}

export function ServicesSection({ onSelectService }: ServicesSectionProps) {
  return (
    <section id="services" className="border-y border-sky-100/80 bg-sky-50/45 py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Our Services"
          title="Comprehensive Treatments Tailored to Your Smile"
          description="From routine preventive visits to advanced restorative solutions, every treatment is performed with precision, gentle care, and modern technology."
        />

        <div className="mt-14 grid gap-6 sm:grid-cols-2 xl:grid-cols-4">
          {DENTAL_SERVICES.map((service) => {
            const Icon = service.icon;
            return (
              <article
                key={service.id}
                className="group soft-card-shadow flex h-full flex-col rounded-3xl border border-sky-100 bg-white p-6 transition-all duration-300 hover:-translate-y-1.5 hover:border-teal-200 hover:shadow-xl hover:shadow-teal-900/8"
              >
                <div className="flex items-start justify-between gap-3">
                  <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-sky-50 to-teal-100/90 text-teal-700 transition-all duration-300 group-hover:from-teal-600 group-hover:to-sky-600 group-hover:text-white group-hover:scale-105">
                    <Icon className="h-7 w-7" aria-hidden="true" />
                  </div>
                  <span className="rounded-full bg-sky-50 px-3 py-1 text-xs font-semibold text-sky-700">
                    {service.tag}
                  </span>
                </div>

                <h3 className="mt-6 font-display text-xl font-bold text-slate-900">
                  {service.title}
                </h3>

                <p className="mt-2.5 text-sm leading-relaxed text-slate-600">
                  {service.shortDescription}
                </p>

                <ul className="mt-5 space-y-2 border-t border-slate-100 pt-4 text-sm text-slate-700">
                  {service.highlights.map((highlight) => (
                    <li key={highlight} className="flex items-start gap-2">
                      <Check
                        className="mt-0.5 h-4 w-4 shrink-0 text-teal-600"
                        aria-hidden="true"
                      />
                      <span>{highlight}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-auto pt-6">
                  <div className="mb-4 flex items-center gap-1.5 text-xs font-medium text-slate-500">
                    <Clock className="h-3.5 w-3.5 text-sky-600" aria-hidden="true" />
                    Typical visit: {service.duration}
                  </div>
                  <a
                    href="#appointment"
                    onClick={() => onSelectService(service.title)}
                    aria-label={`Book ${service.title}`}
                    className="inline-flex w-full items-center justify-center gap-2 rounded-xl border border-teal-200/90 bg-teal-50/70 px-4 py-2.5 text-sm font-semibold text-teal-800 transition-all duration-200 hover:border-teal-600 hover:bg-teal-600 hover:text-white"
                  >
                    Book This Service
                    <ArrowRight
                      className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5"
                      aria-hidden="true"
                    />
                  </a>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
