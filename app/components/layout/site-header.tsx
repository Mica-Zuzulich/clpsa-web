import { ChevronDown, Menu, X } from 'lucide-react';
import { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router';

import { LocaleSwitcher } from '~/components/i18n/locale-switcher';
import { Logo } from '~/components/layout/logo';
import { NAV_ITEMS } from '~/components/layout/nav-items';
import { SocialIcons } from '~/components/layout/social-icons';
import { TopBar } from '~/components/layout/top-bar';
import { localeFromPathname, localizePath } from '~/lib/i18n/runtime';
import { cn } from '~/lib/utils';
import { m } from '~/paraglide/messages';

const SCROLL_THRESHOLD = 60;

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

function stripTrailingSlash(pathname: string) {
  return pathname.length > 1 ? pathname.replace(/\/$/, '') : pathname;
}

export function SiteHeader() {
  const [menuOpen, setMenuOpen] = useState(false);
  const { pathname } = useLocation();
  const locale = localeFromPathname(pathname);
  const current = stripTrailingSlash(pathname);
  const isHome = current === localizePath('/', locale);
  const scrolled = useScrolledPast(SCROLL_THRESHOLD);
  // Transparente con texto blanco sobre la portada del home; sólido al hacer
  // scroll. En las páginas internas no hay portada oscura, así que arranca sólido.
  const solid = scrolled || !isHome || menuOpen;

  return (
    <header
      className={cn(
        'fixed inset-x-0 top-0 z-40 transition-[background-color,box-shadow] duration-300',
        solid ? 'bg-white text-brand-950 shadow-md' : 'bg-transparent text-white'
      )}
    >
      {!solid ? <TopBar /> : null}

      <div
        className={cn(
          'mx-auto flex max-w-7xl items-center justify-between gap-6 px-6 transition-[height] duration-300 lg:px-8',
          solid ? 'h-20' : 'h-24'
        )}
      >
        <Link to={localizePath('/', locale)} className="shrink-0" aria-label={m.site_name()}>
          <Logo variant={solid ? 'default' : 'light'} />
        </Link>

        <nav aria-label={m.nav_main_label()} className="hidden xl:block">
          <ul className="flex items-center gap-7">
            {NAV_ITEMS.map((item) => {
              const href = localizePath(item.path, locale);
              const isActive = current === href;
              return (
                <li key={item.path} className="group relative">
                  <Link
                    to={href}
                    aria-current={isActive ? 'page' : undefined}
                    className={cn(
                      'flex items-center gap-1 py-6 font-display text-[15px] font-semibold transition-colors hover:text-brand-500',
                      isActive && 'text-brand-500'
                    )}
                  >
                    {item.label()}
                    {item.children ? <ChevronDown className="h-3.5 w-3.5" aria-hidden /> : null}
                  </Link>
                  {item.children ? (
                    <ul className="invisible absolute top-full left-0 z-50 min-w-56 border-t-2 border-brand-500 bg-brand-950 py-3 text-white opacity-0 shadow-xl transition-opacity group-focus-within:visible group-focus-within:opacity-100 group-hover:visible group-hover:opacity-100">
                      {item.children.map((child) => (
                        <li key={child.suffix}>
                          <Link
                            to={`${href}${child.suffix}`}
                            className="block px-6 py-2.5 text-sm text-white/85 transition-colors hover:bg-white/5 hover:text-brand-400"
                          >
                            {child.label()}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  ) : null}
                </li>
              );
            })}
          </ul>
        </nav>

        <div className="flex items-center gap-4">
          <SocialIcons
            className="hidden xl:flex"
            itemClassName={
              solid
                ? 'border-brand-950/25 text-brand-950 hover:border-brand-500 hover:bg-brand-500 hover:text-white'
                : 'border-white/40 text-white hover:border-white hover:bg-white hover:text-brand-950'
            }
          />
          <LocaleSwitcher variant={solid ? 'default' : 'light'} className="hidden sm:flex" />
          <button
            type="button"
            onClick={() => setMenuOpen((open) => !open)}
            aria-expanded={menuOpen}
            aria-controls="mobile-nav"
            aria-label={menuOpen ? m.nav_close_menu() : m.nav_open_menu()}
            className="inline-flex h-10 w-10 items-center justify-center transition-colors hover:text-brand-500 xl:hidden"
          >
            {menuOpen ? <X className="h-7 w-7" /> : <Menu className="h-7 w-7" />}
          </button>
        </div>
      </div>

      {menuOpen ? (
        <nav
          id="mobile-nav"
          aria-label={m.nav_main_label()}
          className="max-h-[calc(100dvh-5rem)] overflow-y-auto border-t border-brand-100 bg-white xl:hidden"
        >
          <ul className="mx-auto flex max-w-7xl flex-col px-6 py-3">
            {NAV_ITEMS.map((item) => {
              const href = localizePath(item.path, locale);
              return (
                <li key={item.path} className="border-b border-brand-100 last:border-b-0">
                  <Link
                    to={href}
                    onClick={() => setMenuOpen(false)}
                    className="block py-3 font-display text-base font-semibold"
                  >
                    {item.label()}
                  </Link>
                  {item.children ? (
                    <ul className="mb-3 ml-4 border-l-2 border-brand-200 pl-4">
                      {item.children.map((child) => (
                        <li key={child.suffix}>
                          <Link
                            to={`${href}${child.suffix}`}
                            onClick={() => setMenuOpen(false)}
                            className="block py-1.5 text-sm text-charcoal"
                          >
                            {child.label()}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  ) : null}
                </li>
              );
            })}
            <li className="flex items-center justify-between gap-4 py-4 sm:hidden">
              <LocaleSwitcher variant="default" />
            </li>
            <li className="py-3">
              <SocialIcons itemClassName="border-brand-950/25 text-brand-950 hover:border-brand-500 hover:bg-brand-500 hover:text-white" />
            </li>
          </ul>
        </nav>
      ) : null}
    </header>
  );
}
