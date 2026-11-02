import { Mail, Phone } from 'lucide-react';

import { env, hasContactEmail, hasContactPhone } from '~/lib/env';
import { m } from '~/paraglide/messages';

/** Teléfono y email alineados a la derecha, sobre el header (como la referencia). */
export function TopBar() {
  return (
    <div className="hidden border-b border-white/15 text-sm text-white md:block">
      <div className="mx-auto flex h-11 max-w-7xl items-center justify-end gap-6 px-6 lg:px-8">
        <span className="flex items-center gap-2">
          <Phone className="h-3.5 w-3.5 text-brand-500" aria-hidden />
          <span className="sr-only">{m.topbar_phone_label()}: </span>
          {hasContactPhone ? (
            <a
              href={`tel:${env.VITE_CONTACT_PHONE.replace(/[^+\d]/g, '')}`}
              className="transition-colors hover:text-brand-300"
            >
              {env.VITE_CONTACT_PHONE}
            </a>
          ) : (
            env.VITE_CONTACT_PHONE
          )}
        </span>
        <span className="flex items-center gap-2">
          <Mail className="h-3.5 w-3.5 text-brand-500" aria-hidden />
          <span className="sr-only">{m.topbar_email_label()}: </span>
          {hasContactEmail ? (
            <a
              href={`mailto:${env.VITE_CONTACT_EMAIL}`}
              className="transition-colors hover:text-brand-300"
            >
              {env.VITE_CONTACT_EMAIL}
            </a>
          ) : (
            env.VITE_CONTACT_EMAIL
          )}
        </span>
      </div>
    </div>
  );
}
