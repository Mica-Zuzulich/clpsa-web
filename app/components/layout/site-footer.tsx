import { Container } from '~/components/layout/container';
import { Logo } from '~/components/layout/logo';
import { env } from '~/lib/env';
import { cn } from '~/lib/utils';
import { m } from '~/paraglide/messages';

const EXPERTISE_LINKS = [
  { href: '#services', label: () => m.service_web_title() },
  { href: '#services', label: () => m.service_mobile_title() },
  { href: '#services', label: () => m.service_cloud_title() },
  { href: '#services', label: () => m.service_backend_title() },
] as const;

const COMPANY_LINKS = [
  { href: '#work', label: () => m.nav_work() },
  { href: '#about', label: () => m.nav_about() },
  { href: '#contact', label: () => m.nav_contact() },
] as const;

// Orange as a pointed detail here (client feedback: the section-wide orange
// gradient read as too much) — the footer background stays the brand dark
// it had before this rebalancing pass.
const FOOTER_HEADING_CLASSES = 'text-sm font-semibold tracking-widest text-secondary-100 uppercase';
const FOOTER_LINK_CLASSES = 'text-white/60 transition-colors hover:text-white';

export function SiteFooter() {
  return (
    <footer className="relative overflow-hidden bg-brand-800">
      {/* gradient hairline on top, a "seam" with the rest of the site */}
      <div
        aria-hidden
        className="h-1 w-full"
        style={{
          background:
            'linear-gradient(90deg, var(--color-brand-400), var(--color-brand-500), var(--color-brand-400))',
        }}
      />

      {/* subtle background glow */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 opacity-40"
        style={{
          background:
            'radial-gradient(ellipse 50% 60% at 10% 0%, color-mix(in srgb, var(--color-brand-500) 20%, transparent), transparent 70%), radial-gradient(ellipse 50% 60% at 90% 100%, color-mix(in srgb, var(--color-brand-400) 20%, transparent), transparent 70%)',
        }}
      />

      <Container className="relative py-16">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-4">
          <div className="flex flex-col items-start gap-3">
            <Logo variant="light" className="text-white" />
            <p className="max-w-xs text-sm text-white/60">{m.footer_built_with()}</p>
          </div>

          <div className="grid grid-cols-2 gap-8 md:col-span-2">
            <div>
              <h3 className={FOOTER_HEADING_CLASSES}>{m.footer_expertise_heading()}</h3>
              <ul className="mt-5 space-y-3 text-sm">
                {EXPERTISE_LINKS.map((link) => (
                  <li key={link.label()}>
                    <a href={link.href} className={FOOTER_LINK_CLASSES}>
                      {link.label()}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className={FOOTER_HEADING_CLASSES}>{m.footer_company_heading()}</h3>
              <ul className="mt-5 space-y-3 text-sm">
                {COMPANY_LINKS.map((link) => (
                  <li key={link.href}>
                    <a href={link.href} className={FOOTER_LINK_CLASSES}>
                      {link.label()}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div>
            <h3 className={FOOTER_HEADING_CLASSES}>{m.footer_connect_heading()}</h3>
            <a
              href={`mailto:${env.VITE_CONTACT_EMAIL}`}
              className={cn('mt-5 block text-sm', FOOTER_LINK_CLASSES)}
            >
              {env.VITE_CONTACT_EMAIL}
            </a>

            <div className="mt-8 border-t border-white/10 pt-8">
              <p className="text-sm text-white/50">
                &copy; {new Date().getFullYear()} {m.site_name()}. {m.footer_rights()}
              </p>
            </div>
          </div>
        </div>
      </Container>
    </footer>
  );
}
