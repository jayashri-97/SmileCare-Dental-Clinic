import { Quote, Star } from 'lucide-react';
import { TESTIMONIALS } from '../data/clinicData';
import { SectionHeader } from './SectionHeader';

export function TestimonialsSection() {
  return (
    <section
      id="testimonials"
      className="border-y border-sky-100/80 bg-gradient-to-b from-teal-50/45 via-sky-50/35 to-white py-20 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Patient Testimonials"
          title="Real Stories from Confident, Smiling Patients"
          description="Nothing speaks louder than the comfort and confidence of the families who trust SmileCare Dental Clinic with their oral health."
        />

        <div className="mt-14 grid gap-6 md:grid-cols-3">
          {TESTIMONIALS.map((testimonial) => (
            <figure
              key={testimonial.id}
              className="soft-card-shadow relative flex h-full flex-col rounded-3xl border border-sky-100 bg-white p-7 transition-all duration-300 hover:-translate-y-1 hover:border-teal-200 hover:shadow-xl hover:shadow-teal-900/8"
            >
              <div className="flex items-center justify-between">
                <div
                  className="flex items-center gap-0.5 text-amber-400"
                  aria-label={`${testimonial.rating} out of 5 stars`}
                >
                  {Array.from({ length: testimonial.rating }).map((_, idx) => (
                    <Star key={idx} className="h-4 w-4 fill-current" aria-hidden="true" />
                  ))}
                </div>
                <Quote className="h-7 w-7 text-teal-200" aria-hidden="true" />
              </div>

              <blockquote className="mt-5 flex-1 text-[15px] leading-relaxed text-slate-600">
                “{testimonial.quote}”
              </blockquote>

              <figcaption className="mt-6 flex items-center gap-3.5 border-t border-slate-100 pt-5">
                <img
                  src={testimonial.avatar}
                  alt={`Portrait of ${testimonial.name}`}
                  className="h-12 w-12 rounded-full object-cover object-top ring-2 ring-teal-100"
                  loading="lazy"
                />
                <div className="min-w-0">
                  <p className="truncate font-display text-sm font-bold text-slate-900">
                    {testimonial.name}
                  </p>
                  <p className="truncate text-xs text-slate-500">{testimonial.role}</p>
                  <span className="mt-1 inline-block rounded-full bg-teal-50 px-2.5 py-0.5 text-[11px] font-semibold text-teal-700">
                    {testimonial.service}
                  </span>
                </div>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
