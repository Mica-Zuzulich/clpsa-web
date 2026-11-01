import { motion, useReducedMotion } from 'framer-motion';
import { Menu, X } from 'lucide-react';
import { useEffect, useState } from 'react';
import { useLocation } from 'react-router';

import { LocaleSwitcher } from '~/components/i18n/locale-switcher';
import { Container } from '~/components/layout/container';
import { Logo } from '~/components/layout/logo';
import { buttonVariants } from '~/components/ui/button';
import { localeFromPathname, localizePath } from '~/lib/i18n/runtime';
import { tapScale } from '~/lib/motion';
import { cn } from '~/lib/utils';
import { m } from '~/paraglide/messages';

const TRANSPARENT_SCROLL_THRESHOLD = 40;

const NAV_ITEMS = [
  { href: '#services', label: () => m.nav_services() },
  { href: '#work', label: () => m.nav_work() },
  { href: '#about', label: () => m.nav_about() },
] as const;

const ANCHOR_ITEMS = NAV_ITEMS.filter((item) => item.href.startsWith('#'));
type NavHref = (typeof NAV_ITEMS)[number]['href'];

function useActiveSection() {
  const [activeHref, setActiveHref] = useState<string>(ANCHOR_ITEMS[0]?.href ?? '');

  useEffect(() => {
    const sections = ANCHOR_ITEMS.map((item) => ({
      href: item.href,
      el: document.getElementById(item.href.slice(1)),
    })).filter((s): s is { href: NavHref; el: HTMLElement } => s.el !== null);
    if (sections.length === 0) return;

    const ratios = new Map<string, number>();

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          const match = sections.find((s) => s.el === entry.target);
          if (match) ratios.set(match.href, entry.intersectionRatio);
        });

        let best: string | null = null;
        let bestRatio = 0;
        ratios.forEach((ratio, href) => {
          if (ratio > bestRatio) {
            bestRatio = ratio;
            best = href;
          }
        });
        if (best) setActiveHref(best);
      },
      { threshold: [0, 0.25, 0.5, 0.75, 1] }
    );

    sections.forEach((s) => observer.observe(s.el));
    return () => observer.disconnect();
  }, []);

  return activeHref;
}

function isNavItemActive(href: string, activeHref: string, pathname: string) {
  return href.startsWith('#') ? activeHref === href : pathname.endsWith(href);
}

function useScrolledPast(threshold: number) {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > threshold);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, [threshold]);

  return scrolled;
}

export function SiteHeader() {
  const [menuOpen, setMenuOpen] = useState(false);
  const activeHref = useActiveSection();
  const { pathname } = useLocation();
  const locale = localeFromPathname(pathname);
  const isHome = pathname === localizePath('/', locale);
  const shouldReduceMotion = useReducedMotion();
  const scrolled = useScrolledPast(TRANSPARENT_SCROLL_THRESHOLD);
  const transparent = !scrolled;

  // On any page other than the home page, "#services" would resolve
  // relative to the current path (e.g. `/about#services`, which doesn't
  // exist) instead of scrolling the home page.
  const resolveAnchorHref = (href: string) =>
    isHome ? href : `${localizePath('/', locale)}${href}`;

  return (
    <header
      className={cn(
        'fixed inset-x-0 top-0 z-40 border-b transition-colors duration-300',
        transparent
          ? 'border-transparent bg-transparent'
          : 'border-border bg-background/85 backdrop-blur'
      )}
    >
      <Container className="max-w-none px-6 lg:px-12">
        <div className="flex h-20 items-center justify-between gap-6">
          <a href="#main" className="shrink-0" aria-label="Hibusoft">
            <Logo
              variant={transparent ? 'light' : 'default'}
              className={transparent ? 'text-white' : undefined}
            />
          </a>

          <nav aria-label={m.nav_main_label()} className="hidden items-center gap-10 md:flex">
            {NAV_ITEMS.map((item) => {
              const isActive = isNavItemActive(item.href, activeHref, pathname);
              const className = cn(
                'border-b-2 border-transparent pb-1 text-base font-medium tracking-wide uppercase transition-colors',
                transparent
                  ? isActive
                    ? 'border-white text-white'
                    : 'text-white/80 hover:text-white'
                  : isActive
                    ? 'border-primary text-primary'
                    : 'text-muted-foreground hover:text-primary'
              );

              return (
                <a
                  key={item.href}
                  href={resolveAnchorHref(item.href)}
                  aria-current={isActive ? 'true' : undefined}
                  className={className}
                >
                  {item.label()}
                </a>
              );
            })}
          </nav>

          <div className="flex items-center gap-2">
            <LocaleSwitcher
              className="hidden sm:flex"
              variant={transparent ? 'light' : 'default'}
            />
            <motion.a
              href="#contact"
              whileTap={shouldReduceMotion ? undefined : tapScale}
              className={cn(
                buttonVariants({ size: 'sm' }),
                'hidden tracking-wide uppercase sm:inline-flex',
                transparent && 'bg-white text-primary-container hover:bg-white/90'
              )}
            >
              {m.nav_cta_primary()}
            </motion.a>
            <button
              type="button"
              onClick={() => setMenuOpen((open) => !open)}
              aria-expanded={menuOpen}
              aria-controls="mobile-nav"
              aria-label={menuOpen ? m.nav_close_menu() : m.nav_open_menu()}
              className={cn(
                buttonVariants({ variant: 'ghost', size: 'sm' }),
                'md:hidden',
                transparent && 'text-white hover:bg-white/10'
              )}
            >
              {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>
      </Container>

      {menuOpen && (
        <nav
          id="mobile-nav"
          aria-label={m.nav_main_label()}
          className="border-t border-border bg-background md:hidden"
        >
          <Container className="flex flex-col gap-1 py-4">
            {NAV_ITEMS.map((item) => {
              const isActive = isNavItemActive(item.href, activeHref, pathname);
              const className = cn(
                'rounded-md px-3 py-2.5 text-sm font-medium tracking-wide uppercase transition-colors',
                isActive ? 'text-primary' : 'text-muted-foreground hover:text-primary'
              );

              return (
                <a
                  key={item.href}
                  href={resolveAnchorHref(item.href)}
                  onClick={() => setMenuOpen(false)}
                  aria-current={isActive ? 'true' : undefined}
                  className={className}
                >
                  {item.label()}
                </a>
              );
            })}
            <motion.a
              href="#contact"
              onClick={() => setMenuOpen(false)}
              whileTap={shouldReduceMotion ? undefined : tapScale}
              className={cn(buttonVariants({ size: 'sm' }), 'mt-2 tracking-wide uppercase')}
            >
              {m.nav_cta_primary()}
            </motion.a>
            <LocaleSwitcher className="mt-2 px-1 sm:hidden" />
          </Container>
        </nav>
      )}
    </header>
  );
}
