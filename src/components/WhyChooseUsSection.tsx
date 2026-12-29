import { ShieldCheck } from 'lucide-react';
import { WHY_CHOOSE_US } from '../data/clinicData';
import { SectionHeader } from './SectionHeader';

export function WhyChooseUsSection() {
  return (
    <section id="why-us" className="bg-white py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Features Column */}
          <div className="lg:col-span-7">
            <SectionHeader
              align="left"
              eyebrow="Why Choose Us"
              title="Thoughtful Dentistry Built Around Your Comfort and Trust"
              description="We combine skilled specialists, state-of-the-art digital tools, and fair, transparent pricing to deliver stress-free care you can rely on."
            />

            <div className="mt-10 grid gap-5 sm:grid-cols-2">
              {WHY_CHOOSE_US.map((feature) => {
                const Icon = feature.icon;
                return (
                  <div
                    key={feature.id}
                    className="group rounded-2xl border border-sky-100 bg-gradient-to-b from-white to-sky-50/35 p-6 transition-all duration-300 hover:-translate-y-1 hover:border-teal-200 hover:bg-white hover:shadow-lg hover:shadow-sky-900/8"
                  >
                    <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-teal-50 text-teal-600 ring-1 ring-teal-100 transition-colors duration-300 group-hover:bg-teal-600 group-hover:text-white">
                      <Icon className="h-6 w-6" aria-hidden="true" />
                    </div>
                    <h3 className="mt-4 font-display text-lg font-bold text-slate-900">
                      {feature.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-slate-600">
                      {feature.description}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Modern Clinic Technology Visual Column */}
          <div className="relative lg:col-span-5">
            <div className="relative overflow-hidden rounded-[1.75rem] border border-sky-100 bg-sky-50 shadow-xl shadow-sky-900/10">
              <img
                src="/images/clinic-tech.jpg"
                alt="Modern digital 3D dental scanner and clean treatment suite at SmileCare Dental Clinic"
                className="aspect-[4/3] w-full object-cover object-center lg:aspect-[5/5.5]"
                loading="lazy"
              />
              <div
                aria-hidden="true"
                className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-slate-900/65 via-slate-900/20 to-transparent"
              />
              <div className="absolute inset-x-4 bottom-4 rounded-2xl border border-white/25 bg-white/92 p-4 shadow-lg backdrop-blur-md">
                <div className="flex items-start gap-3">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-sky-100 text-sky-700">
                    <ShieldCheck className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <div>
                    <p className="font-display text-sm font-bold text-slate-900">
                      Low-Dose Digital Diagnostics
                    </p>
                    <p className="mt-0.5 text-xs leading-relaxed text-slate-600">
                      No messy impressions—our 3D scanner captures accurate results comfortably in
                      minutes.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
