import { Mail, Phone } from 'lucide-react';
import { Link, useLocation } from 'react-router';

import { Container } from '~/components/layout/container';
import { Logo } from '~/components/layout/logo';
import { NAV_ITEMS } from '~/components/layout/nav-items';
import { SocialIcons } from '~/components/layout/social-icons';
import { env, hasContactEmail, hasContactPhone } from '~/lib/env';
import { localeFromPathname, localizePath } from '~/lib/i18n/runtime';
import { m } from '~/paraglide/messages';

const HEADING = 'font-display text-[13px] font-bold tracking-[0.2em] text-brand-500 uppercase';
const TEXT = 'text-sm leading-relaxed text-white/75';
const LINK = 'transition-colors hover:text-brand-400';

/** Cuatro columnas sobre azul marino y copyright centrado (como la referencia). */
export function SiteFooter() {
  const locale = localeFromPathname(useLocation().pathname);

  return (
    <footer className="bg-brand-950 text-white">
      <Container className="max-w-7xl py-16">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-4">
          <div>
            <Logo variant="light" />
          </div>

          <div>
            <h3 className={HEADING}>{m.footer_office_heading()}</h3>
            <p className={`${TEXT} mt-4`}>{m.footer_office_address()}</p>
            <ul className={`${TEXT} mt-4 space-y-2`}>
              <li className="flex items-center gap-2">
                <Phone className="h-4 w-4 shrink-0 text-brand-500" aria-hidden />
                {hasContactPhone ? (
                  <a href={`tel:${env.VITE_CONTACT_PHONE.replace(/[^+\d]/g, '')}`} className={LINK}>
                    {env.VITE_CONTACT_PHONE}
                  </a>
                ) : (
                  env.VITE_CONTACT_PHONE
                )}
              </li>
              <li className="flex items-center gap-2">
                <Mail className="h-4 w-4 shrink-0 text-brand-500" aria-hidden />
                {hasContactEmail ? (
                  <a href={`mailto:${env.VITE_CONTACT_EMAIL}`} className={LINK}>
                    {env.VITE_CONTACT_EMAIL}
                  </a>
                ) : (
                  env.VITE_CONTACT_EMAIL
                )}
              </li>
            </ul>
          </div>

          <div className="grid grid-cols-2 gap-8">
            <div>
              <h3 className={HEADING}>{m.footer_contents_heading()}</h3>
              <ul className={`${TEXT} mt-4 space-y-2`}>
                {NAV_ITEMS.map((item) => (
                  <li key={item.path}>
                    <Link to={localizePath(item.path, locale)} className={LINK}>
                      {item.label()}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h3 className={HEADING}>{m.footer_follow_heading()}</h3>
              <SocialIcons
                className="mt-4 flex-wrap"
                itemClassName="border-white/30 text-white hover:border-brand-500 hover:bg-brand-500"
              />
            </div>
          </div>
        </div>
      </Container>

      <div className="border-t border-white/10">
        <Container className="max-w-7xl py-6 text-center text-xs leading-relaxed text-white/60">
          <p>
            &copy; {new Date().getFullYear()} {m.site_name()} — {m.footer_copyright()}
          </p>
          <p>{m.footer_credit()}</p>
        </Container>
      </div>
    </footer>
  );
}
