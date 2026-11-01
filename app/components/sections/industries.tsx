import '@fontsource-variable/hanken-grotesk';
import '@fontsource-variable/jetbrains-mono';

import { useState } from 'react';
import { BriefcaseMedical, GraduationCap, Network, Shield, type LucideIcon } from 'lucide-react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';

import { Container } from '~/components/layout/container';
import { cn } from '~/lib/utils';
import { m } from '~/paraglide/messages';

type Industry = {
  icon: LucideIcon;
  title: () => string;
  description: () => string;
  color: string;
};

const INDUSTRIES: Industry[] = [
  {
    icon: BriefcaseMedical,
    title: () => m.industry_healthcare_title(),
    description: () => m.industry_healthcare_description(),
    color: 'var(--color-brand-800)',
  },
  {
    icon: Shield,
    title: () => m.industry_insurtech_title(),
    description: () => m.industry_insurtech_description(),
    color: 'var(--color-secondary-700)',
  },
  {
    icon: GraduationCap,
    title: () => m.industry_edtech_title(),
    description: () => m.industry_edtech_description(),
    // Cycles brand/secondary/tertiary/brand so all three living colors get
    // real weight in this panel, not just a two-way split.
    color: 'var(--color-tertiary-700)',
  },
  {
    icon: Network,
    title: () => m.industry_saas_title(),
    description: () => m.industry_saas_description(),
    color: 'var(--color-brand-800)',
  },
];

export function Industries() {
  const shouldReduceMotion = useReducedMotion();
  const [active, setActive] = useState(0);
  // `active` is only ever set from a real `INDUSTRIES` index (see the
  // button `onClick`/`onMouseEnter` below), so this lookup can never miss.
  const current = INDUSTRIES[active]!;
  const CurrentIcon = current.icon;

  return (
    // continuous background (title + selector live on the same surface, no seams)
    <section id="industries" className="relative overflow-hidden bg-brand-50 py-20 md:py-28">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 opacity-70"
        style={{
          background:
            'radial-gradient(ellipse 50% 40% at 10% 0%, color-mix(in srgb, var(--color-brand-700) 9%, transparent), transparent 70%), radial-gradient(ellipse 50% 40% at 90% 100%, color-mix(in srgb, var(--color-brand-400) 9%, transparent), transparent 70%)',
        }}
      />

      <Container className="relative">
        <div className="mx-auto max-w-2xl text-center">
          <p className="font-label text-sm font-semibold tracking-widest text-brand-800 uppercase">
            {m.industries_eyebrow()}
          </p>
          <h2 className="mt-3 font-hanken text-3xl font-bold text-brand-900 sm:text-4xl">
            {m.industries_title()}
          </h2>
        </div>

        <div className="mt-14 grid gap-3 lg:grid-cols-[minmax(0,340px)_1fr] lg:gap-10">
          <div className="flex gap-2 overflow-x-auto pb-2 lg:flex-col lg:gap-0 lg:overflow-visible lg:divide-y lg:divide-brand-200 lg:pb-0">
            {INDUSTRIES.map((industry, index) => {
              const isActive = index === active;
              return (
                <button
                  key={industry.title()}
                  type="button"
                  onClick={() => setActive(index)}
                  onMouseEnter={() => setActive(index)}
                  className={cn(
                    'group flex shrink-0 items-center gap-4 rounded-2xl px-5 py-4 text-left transition-colors lg:w-full lg:rounded-none lg:px-2',
                    isActive
                      ? 'bg-white shadow-md shadow-brand-800/10 lg:bg-transparent lg:shadow-none'
                      : 'hover:bg-white/60 lg:hover:bg-transparent'
                  )}
                >
                  <span
                    className="font-mono text-xs font-medium tabular-nums transition-colors"
                    style={{ color: isActive ? industry.color : 'var(--color-neutral-muted)' }}
                  >
                    0{index + 1}
                  </span>
                  <span
                    className={cn(
                      'font-hanken text-base font-semibold transition-colors sm:text-lg',
                      isActive ? 'text-brand-900' : 'text-brand-600'
                    )}
                  >
                    {industry.title()}
                  </span>
                  <span
                    aria-hidden
                    className={cn(
                      'ml-auto hidden h-1.5 w-1.5 shrink-0 rounded-full transition-opacity lg:block',
                      isActive ? 'opacity-100' : 'opacity-0'
                    )}
                    style={{ backgroundColor: industry.color }}
                  />
                </button>
              );
            })}
          </div>

          <div className="relative min-h-[22rem] overflow-hidden rounded-3xl sm:min-h-[26rem]">
            <AnimatePresence mode="wait">
              <motion.div
                key={active}
                initial={shouldReduceMotion ? undefined : { opacity: 0, x: 16 }}
                animate={{ opacity: 1, x: 0 }}
                exit={shouldReduceMotion ? undefined : { opacity: 0, x: -16 }}
                transition={{ duration: 0.35, ease: 'easeOut' }}
                className="absolute inset-0 flex flex-col justify-end overflow-hidden p-9 lg:p-12"
                style={{
                  // `${current.color}CC` (hex + alpha suffix) breaks once `color`
                  // is a `var(...)` string instead of a raw hex literal, so the
                  // opacity step goes through `color-mix` instead — works for
                  // both the brand tokens and the literal orange one-off.
                  background: `linear-gradient(135deg, ${current.color}, color-mix(in srgb, ${current.color} 80%, transparent))`,
                }}
              >
                <CurrentIcon
                  aria-hidden
                  className="pointer-events-none absolute -top-10 -right-10 h-56 w-56 text-white/10"
                  strokeWidth={1}
                />

                <span className="relative flex h-14 w-14 items-center justify-center rounded-2xl bg-white/15">
                  <CurrentIcon className="h-7 w-7 text-white" strokeWidth={1.5} aria-hidden />
                </span>
                <h3 className="relative mt-6 font-hanken text-2xl font-semibold text-white sm:text-3xl">
                  {current.title()}
                </h3>
                <p className="relative mt-3 max-w-md text-base text-white/85">
                  {current.description()}
                </p>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </Container>
    </section>
  );
}
