import { CakeSlice } from 'lucide-react';

export default function AuthLayout({ eyebrow, title, subtitle, features = [], children }) {
  return (
    <div className="flex min-h-screen bg-surface font-body">
      {/* Brand panel */}
      <aside className="relative hidden w-[44%] max-w-[560px] flex-col justify-between overflow-hidden bg-primary px-12 py-12 text-white lg:flex">
        {/* signature texture: scattered cake-slice motif, faint */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-[0.08]"
          style={{
            backgroundImage:
              'radial-gradient(circle at 15% 20%, white 0, transparent 40%), radial-gradient(circle at 85% 15%, white 0, transparent 35%), radial-gradient(circle at 75% 80%, white 0, transparent 45%), radial-gradient(circle at 10% 85%, white 0, transparent 35%)',
          }}
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-primary-light/30 blur-3xl"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-32 -left-16 h-80 w-80 rounded-full bg-primary-dark/40 blur-3xl"
        />

        <div className="relative z-10">
          <div className="flex items-center gap-2.5">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-white/15 backdrop-blur-sm">
              <CakeSlice size={20} strokeWidth={2} />
            </div>
            <div className="flex flex-col leading-tight">
              <span className="font-display text-lg font-semibold">Sweetly Found</span>
              <span className="text-xs text-white/70">Admin Console</span>
            </div>
          </div>

          <div className="mt-20">
            <span className="text-xs font-semibold uppercase tracking-[0.14em] text-white/60">{eyebrow}</span>
            <h2 className="mt-3 font-display text-[34px] font-semibold leading-[1.15]">{title}</h2>
            <p className="mt-4 max-w-sm text-[15px] leading-relaxed text-white/75">{subtitle}</p>
          </div>

          {features.length > 0 && (
            <ul className="mt-10 space-y-4">
              {features.map(({ icon: Icon, text }, i) => (
                <li key={i} className="flex items-center gap-3 text-[14px] text-white/85">
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-white/12">
                    <Icon size={16} strokeWidth={2} />
                  </span>
                  {text}
                </li>
              ))}
            </ul>
          )}
        </div>

        <p className="relative z-10 text-xs text-white/50">
          © {new Date().getFullYear()} Sweetly Found. Hyperlocal, artisanal, baked with care.
        </p>
      </aside>

      {/* Form panel */}
      <main className="flex w-full flex-1 items-center justify-center px-5 py-10 sm:px-8 lg:px-16">
        <div className="w-full max-w-[420px]">{children}</div>
      </main>
    </div>
  );
}
