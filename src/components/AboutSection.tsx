import { CheckCircle2, Sparkles } from 'lucide-react';
import { ABOUT_COMMITMENTS, CLINIC_STATS } from '../data/clinicData';
import { SectionHeader } from './SectionHeader';

export function AboutSection() {
  return (
    <section id="about" className="bg-white py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Team Image Column */}
          <div className="relative lg:col-span-6">
            <div className="relative mx-auto max-w-xl lg:max-w-none">
              <div
                aria-hidden="true"
                className="absolute -bottom-4 -left-4 h-36 w-36 rounded-3xl bg-sky-100/90"
              />
              <div
                aria-hidden="true"
                className="absolute -top-4 -right-4 h-28 w-28 rounded-3xl bg-teal-100/80"
              />

              <div className="relative overflow-hidden rounded-[1.75rem] border border-sky-100 bg-sky-50 shadow-xl shadow-sky-900/10">
                <img
                  src="/images/clinic-team.jpg"
                  alt="SmileCare Dental Clinic's welcoming team of experienced dentists"
                  className="aspect-[4/3] w-full object-cover object-top"
                  loading="lazy"
                />
              </div>

              {/* Experience Highlight Badge */}
              <div className="mt-4 inline-flex items-center gap-3 rounded-2xl border border-teal-100 bg-white px-5 py-3.5 shadow-lg shadow-sky-900/10 sm:absolute sm:-right-4 sm:-bottom-6 sm:mt-0">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-teal-600 text-white">
                  <Sparkles className="h-5 w-5" aria-hidden="true" />
                </div>
                <div>
                  <p className="font-display text-xl font-extrabold leading-none text-slate-900">
                    15+ Years
                  </p>
                  <p className="mt-1 text-xs font-medium text-slate-600">
                    Caring for local families
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Story Column */}
          <div className="lg:col-span-6">
            <SectionHeader
              align="left"
              eyebrow="About SmileCare"
              title="Dedicated to Quality Care and Lifelong Healthy Smiles"
              description="Founded with a simple belief that visiting the dentist should feel reassuring and respectful, SmileCare Dental Clinic blends modern clinical precision with genuine warmth."
            />

            <p className="mt-5 text-base leading-relaxed text-slate-600">
              Our multidisciplinary team takes time to listen, explain every option clearly, and
              tailor treatments to your unique comfort and long-term oral wellness. Whether you
              are visiting for a routine checkup or a complete smile restoration, you are always
              in compassionate hands.
            </p>

            <ul className="mt-7 grid gap-3.5 sm:grid-cols-2">
              {ABOUT_COMMITMENTS.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-2.5 rounded-xl border border-sky-100/90 bg-sky-50/45 p-3.5 text-sm font-medium text-slate-700"
                >
                  <CheckCircle2
                    className="mt-0.5 h-5 w-5 shrink-0 text-teal-600"
                    aria-hidden="true"
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            <div className="mt-8">
              <a
                href="#appointment"
                className="inline-flex items-center rounded-xl border border-teal-200 bg-teal-50 px-5 py-3 text-sm font-semibold text-teal-800 transition-all duration-200 hover:-translate-y-0.5 hover:bg-teal-600 hover:text-white hover:border-teal-600"
              >
                Schedule a Consultation
              </a>
            </div>
          </div>
        </div>

        {/* Clinic Metrics Bar */}
        <div className="mt-16 grid grid-cols-2 gap-4 rounded-3xl border border-sky-100 bg-gradient-to-r from-sky-50/90 via-white to-teal-50/80 p-6 sm:p-8 lg:grid-cols-4 lg:gap-8">
          {CLINIC_STATS.map((stat) => (
            <div key={stat.label} className="text-center">
              <p className="font-display text-3xl font-extrabold tracking-tight text-teal-700 sm:text-4xl">
                {stat.value}
              </p>
              <p className="mt-1.5 text-xs font-medium text-slate-600 sm:text-sm">
                {stat.label}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
