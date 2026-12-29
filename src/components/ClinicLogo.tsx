interface ClinicLogoProps {
  variant?: 'light' | 'dark';
  compact?: boolean;
}

export function ClinicLogo({ variant = 'light', compact = false }: ClinicLogoProps) {
  const isDark = variant === 'dark';

  return (
    <a
      href="#home"
      aria-label="SmileCare Dental Clinic Home"
      className="group inline-flex items-center gap-2.5 focus:outline-none focus-visible:ring-2 focus-visible:ring-teal-500 rounded-xl"
    >
      <span className="relative flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-sky-500 to-teal-500 text-white shadow-md shadow-teal-500/20 transition-transform duration-300 group-hover:scale-105">
        <svg
          viewBox="0 0 28 28"
          fill="none"
          aria-hidden="true"
          className="h-6 w-6"
        >
          <path
            d="M14 5.5c-2.2 0-3.4-1-5.1-1-2.5 0-4.4 2.2-4.4 5.2 0 4.5 1.8 8.3 3.2 12.1.6 1.5 2.4 1.6 3.1.2l1.4-2.8c.7-1.4 2.9-1.4 3.6 0l1.4 2.8c.7 1.4 2.5 1.3 3.1-.2 1.4-3.8 3.2-7.6 3.2-12.1 0-3-1.9-5.2-4.4-5.2-1.7 0-2.9 1-5.1 1Z"
            fill="currentColor"
            fillOpacity="0.96"
          />
          <path
            d="M9.8 11.4c1.1 1.4 2.5 2.1 4.2 2.1s3.1-.7 4.2-2.1"
            stroke="#0d9488"
            strokeWidth="1.9"
            strokeLinecap="round"
          />
        </svg>
      </span>
      <span className="flex flex-col leading-tight">
        <span
          className={`font-display text-lg font-extrabold tracking-tight ${
            isDark ? 'text-white' : 'text-slate-900'
          }`}
        >
          Smile<span className={isDark ? 'text-teal-300' : 'text-teal-600'}>Care</span>
        </span>
        {!compact && (
          <span
            className={`text-[11px] font-medium tracking-wide uppercase ${
              isDark ? 'text-sky-200/80' : 'text-sky-700/80'
            }`}
          >
            Dental Clinic
          </span>
        )}
      </span>
    </a>
  );
}
