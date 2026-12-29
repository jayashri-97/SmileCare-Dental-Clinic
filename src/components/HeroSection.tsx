import { ArrowRight, CalendarDays, CheckCircle2, ShieldCheck, Star } from 'lucide-react';

export function HeroSection() {
  return (
    <section id="home" className="hero-mesh relative overflow-hidden border-b border-sky-100/70">
      {/* Decorative soft background circles */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-28 -right-28 h-96 w-96 rounded-full bg-teal-200/25 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-24 -left-24 h-80 w-80 rounded-full bg-sky-200/35 blur-3xl"
      />

      <div className="relative mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8 lg:py-24">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Left Copy Column */}
          <div className="lg:col-span-6">
            <div className="inline-flex items-center gap-2 rounded-full border border-sky-200/80 bg-white/85 px-4 py-1.5 text-xs font-semibold tracking-wide text-sky-800 shadow-sm backdrop-blur-sm">
              <ShieldCheck className="h-4 w-4 text-teal-600" aria-hidden="true" />
              Trusted Modern Family Dentistry
            </div>

            <h1 className="mt-6 font-display text-4xl font-extrabold leading-[1.12] tracking-tight text-slate-900 sm:text-5xl lg:text-[3.4rem]">
              Your Smile Deserves the{' '}
              <span className="bg-gradient-to-r from-teal-600 to-sky-600 bg-clip-text text-transparent">
                Best Care
              </span>
            </h1>

            <p className="mt-5 max-w-xl text-base leading-relaxed text-slate-600 sm:text-lg">
              Experience gentle, personalized dentistry in a calm and modern clinic. From
              preventive cleanings to brightening treatments and dental implants, our caring team
              is here to protect your smile at every stage of life.
            </p>

            {/* Primary & Secondary CTAs */}
            <div className="mt-8 flex flex-col gap-3.5 sm:flex-row sm:items-center">
              <a
                href="#appointment"
                className="inline-flex items-center justify-center gap-2.5 rounded-xl bg-teal-600 px-7 py-3.5 text-base font-semibold text-white shadow-lg shadow-teal-600/20 transition-all duration-200 hover:-translate-y-0.5 hover:bg-teal-700 hover:shadow-xl hover:shadow-teal-600/25 focus:outline-none focus-visible:ring-2 focus-visible:ring-teal-500 focus-visible:ring-offset-2"
              >
                <CalendarDays className="h-5 w-5" aria-hidden="true" />
                Book Your Appointment
              </a>
              <a
                href="#services"
                className="inline-flex items-center justify-center gap-2 rounded-xl border border-sky-200 bg-white/90 px-6 py-3.5 text-base font-semibold text-sky-900 shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:border-teal-300 hover:bg-teal-50/70 hover:text-teal-800"
              >
                Explore Services
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>

            {/* Subtle Trust Bar */}
            <div className="mt-9 flex flex-wrap items-center gap-x-6 gap-y-3 border-t border-sky-200/70 pt-6 text-sm text-slate-600">
              <div className="flex items-center gap-2">
                <div className="flex items-center text-amber-400" aria-label="4.9 out of 5 stars">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star key={i} className="h-4 w-4 fill-current" aria-hidden="true" />
                  ))}
                </div>
                <span className="font-semibold text-slate-900">4.9/5</span>
                <span>from 850+ reviews</span>
              </div>
              <div className="flex items-center gap-1.5">
                <CheckCircle2 className="h-4 w-4 text-teal-600" aria-hidden="true" />
                <span>Same-week appointments</span>
              </div>
            </div>
          </div>

          {/* Right Visual Column */}
          <div className="relative lg:col-span-6">
            <div className="relative mx-auto max-w-2xl">
              <div
                aria-hidden="true"
                className="absolute -inset-3 rounded-[2rem] bg-gradient-to-tr from-sky-200/60 via-white/40 to-teal-200/60 blur-sm"
              />
              <div className="relative overflow-hidden rounded-[1.75rem] border border-white/80 bg-white shadow-2xl shadow-sky-900/10">
                <img
                  src="/images/hero-clinic.jpg"
                  alt="Friendly dentist welcoming a smiling patient inside SmileCare Dental Clinic"
                  className="aspect-[16/11] w-full object-cover object-center transition-transform duration-700 hover:scale-[1.02]"
                />
              </div>

              {/* Floating Patient Comfort Badge */}
              <div className="mt-4 flex items-center gap-3.5 rounded-2xl border border-sky-100 bg-white/95 p-4 shadow-lg shadow-sky-900/10 backdrop-blur-md sm:absolute sm:-bottom-6 sm:left-6 sm:mt-0">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-teal-50 to-sky-100 text-teal-600">
                  <ShieldCheck className="h-6 w-6" aria-hidden="true" />
                </div>
                <div>
                  <p className="font-display text-sm font-bold text-slate-900">
                    Gentle, Pain-Free Care
                  </p>
                  <p className="text-xs text-slate-600">
                    Calm suites &amp; advanced digital dentistry
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
