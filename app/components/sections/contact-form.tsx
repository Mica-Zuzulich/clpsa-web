import { motion, useReducedMotion } from 'framer-motion';
import { Send } from 'lucide-react';
import { useId, useState } from 'react';
import { useLocation } from 'react-router';

import { siteUrl } from '~/lib/env';
import { localeFromPathname } from '~/lib/i18n/runtime';

import { tapScale } from '~/lib/motion';
import { m } from '~/paraglide/messages';

// Límites del formulario. Son ayudas de UX (los aplica el navegador de forma
// nativa), no un límite de seguridad: Web3Forms debe validar por su cuenta.
// Web3Forms: la access key viene de VITE_WEB3FORMS_KEY. Es pública por diseño
// (queda en el HTML); el servicio la limita al dominio registrado.
const WEB3FORMS_ENDPOINT = 'https://api.web3forms.com/submit';

const MAX_NAME_LENGTH = 100;
const MAX_COMPANY_LENGTH = 100;
const MAX_EMAIL_LENGTH = 254;
const MIN_DESCRIPTION_LENGTH = 10;
const MAX_DESCRIPTION_LENGTH = 2000;

export function ContactForm() {
  const shouldReduceMotion = useReducedMotion();
  const { pathname } = useLocation();
  const locale = localeFromPathname(pathname);
  const nameId = useId();
  const companyId = useId();
  const emailId = useId();
  const descriptionId = useId();
  const [descriptionLength, setDescriptionLength] = useState(0);

  return (
    // Formulario nativo: sin onSubmit ni preventDefault, el navegador hace el POST
    // a Web3Forms y valida con lo nativo (required, type="email", minLength, maxLength).
    <form action={WEB3FORMS_ENDPOINT} method="POST" className="w-full">
      <input type="hidden" name="access_key" value={import.meta.env.VITE_WEB3FORMS_KEY} />
      {/* Web3Forms redirige acá después del envío (URL absoluta, por idioma). */}
      <input type="hidden" name="redirect" value={`${siteUrl}/${locale}/gracias`} />
      {/* Honeypot de Web3Forms: oculto con CSS (no type="hidden") para que los bots lo marquen. */}
      <input
        type="checkbox"
        name="botcheck"
        className="hidden"
        style={{ display: 'none' }}
        tabIndex={-1}
        autoComplete="off"
        aria-hidden="true"
      />
      <div className="flex flex-col gap-5 rounded-3xl border border-brand-200 bg-white p-8 shadow-sm">
        <div>
          <label htmlFor={nameId} className="mb-2 block text-sm font-medium text-brand-900">
            {m.contact_form_name_label()}
          </label>
          <input
            id={nameId}
            name="name"
            type="text"
            required
            maxLength={MAX_NAME_LENGTH}
            autoComplete="name"
            placeholder={m.contact_form_name_placeholder()}
            className="w-full rounded-xl border border-brand-200 bg-brand-100/50 px-4 py-3 text-brand-900 placeholder:text-brand-800 transition-colors focus:border-brand-700 focus:ring-2 focus:ring-brand-700/20 focus:outline-none"
          />
        </div>

        <div>
          <label htmlFor={emailId} className="mb-2 block text-sm font-medium text-brand-900">
            {m.contact_form_email_label()}
          </label>
          <input
            id={emailId}
            name="email"
            type="email"
            required
            maxLength={MAX_EMAIL_LENGTH}
            autoComplete="email"
            placeholder={m.contact_form_email_placeholder()}
            className="w-full rounded-xl border border-brand-200 bg-brand-100/50 px-4 py-3 text-brand-900 placeholder:text-brand-800 transition-colors focus:border-brand-700 focus:ring-2 focus:ring-brand-700/20 focus:outline-none"
          />
        </div>

        <div>
          <label htmlFor={companyId} className="mb-2 block text-sm font-medium text-brand-900">
            {m.contact_form_company_label()}
          </label>
          <input
            id={companyId}
            name="company"
            type="text"
            maxLength={MAX_COMPANY_LENGTH}
            autoComplete="organization"
            placeholder={m.contact_form_company_placeholder()}
            className="w-full rounded-xl border border-brand-200 bg-brand-100/50 px-4 py-3 text-brand-900 placeholder:text-brand-800 transition-colors focus:border-brand-700 focus:ring-2 focus:ring-brand-700/20 focus:outline-none"
          />
        </div>

        <div>
          <div className="mb-2 flex items-baseline justify-between gap-2">
            <label htmlFor={descriptionId} className="block text-sm font-medium text-brand-900">
              {m.contact_form_description_label()}
            </label>
            <span className="shrink-0 text-xs text-brand-800">
              {m.contact_form_description_counter({
                count: descriptionLength,
                max: MAX_DESCRIPTION_LENGTH,
              })}
            </span>
          </div>
          <textarea
            id={descriptionId}
            name="message"
            required
            minLength={MIN_DESCRIPTION_LENGTH}
            maxLength={MAX_DESCRIPTION_LENGTH}
            rows={4}
            placeholder={m.contact_form_description_placeholder()}
            onChange={(event) => {
              setDescriptionLength(event.target.value.length);
            }}
            className="w-full resize-y rounded-xl border border-brand-200 bg-brand-100/50 px-4 py-3 text-brand-900 placeholder:text-brand-800 transition-colors focus:border-brand-700 focus:ring-2 focus:ring-brand-700/20 focus:outline-none"
          />
        </div>

        <motion.button
          type="submit"
          whileTap={shouldReduceMotion ? undefined : tapScale}
          className="flex w-full items-center justify-center gap-2 rounded-full py-3.5 font-label text-sm font-semibold tracking-wide text-white uppercase shadow-sm transition-opacity hover:opacity-90"
          style={{
            background: 'linear-gradient(135deg, var(--color-flame-400), var(--color-brand-500))',
          }}
        >
          <Send className="h-4 w-4" aria-hidden />
          {m.contact_form_submit()}
        </motion.button>
      </div>
    </form>
  );
}
