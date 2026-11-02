import { useMutation } from '@tanstack/react-query';
import { motion, useReducedMotion } from 'framer-motion';
import { AlertCircle, CheckCircle2, Loader2, Send } from 'lucide-react';
import { useId, useRef, useState, type FormEvent } from 'react';

import { contactEndpoint, FORM_URL_PLACEHOLDER } from '~/lib/env';
import { request } from '~/lib/http/client';
import { HttpError } from '~/lib/http/errors';
import { tapScale } from '~/lib/motion';
import { queryKeys } from '~/lib/query/keys';
import { m } from '~/paraglide/messages';

type ContactPayload = {
  email: string;
  description: string;
  // Mirrors the hidden "company" field below. Sent as-is (usually empty) so
  // the receiving service can drop submissions from bots that skip our JS
  // entirely and POST straight to the endpoint.
  company: string;
};

// Límites del formulario. Son ayudas de UX, no un límite de seguridad: el
// servicio que reciba el formulario debe validar por su cuenta.
const MAX_EMAIL_LENGTH = 254;
const MIN_DESCRIPTION_LENGTH = 10;
const MAX_DESCRIPTION_LENGTH = 2000;

// Deliberately simple/loose — good enough to catch obvious typos ("bob@")
// and give the person a chance to fix them before sending. It is NOT a
// security control: anyone can post directly to the endpoint without ever
// loading this form, so the receiving service's own validation is what counts.
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function errorMessage(error: unknown): string {
  if (error instanceof HttpError) {
    switch (error.kind) {
      case 'timeout':
        return m.contact_form_error_timeout();
      case 'http':
        // 400: el servicio rechazó los datos — un problema de lo que escribió
        // la persona, no de nuestros servidores.
        if (error.status === 400) return m.contact_form_error_validation();
        // 429: límite de envíos del servicio, distinto de "algo está roto".
        if (error.status === 429) return m.contact_form_error_rate_limit();
        return m.contact_form_error_http();
      case 'parse':
        return m.contact_form_error_parse();
      case 'network':
        return m.contact_form_error_network();
    }
  }
  return m.contact_form_error_network();
}

export function ContactForm() {
  const shouldReduceMotion = useReducedMotion();
  const emailId = useId();
  const descriptionId = useId();
  const honeypotId = useId();
  const formRef = useRef<HTMLFormElement>(null);
  // Bots fill every field they find; real visitors never see or touch this one.
  const [honeypot, setHoneypot] = useState('');
  const [descriptionLength, setDescriptionLength] = useState(0);
  // Client-side-only validation message (email format / description length).
  // Kept separate from mutation.error since it's shown before we ever call
  // mutate() — see the comment in handleSubmit for why this isn't a real
  // validation layer.
  const [clientError, setClientError] = useState<string | null>(null);

  const mutation = useMutation({
    mutationKey: queryKeys.contact,
    mutationFn: (payload: ContactPayload) => {
      // TODO(CLPSA): configurar VITE_FORM_URL con el servicio que reciba el
      // formulario. Mientras sea el marcador no se envía nada a ningún lado.
      if (contactEndpoint === FORM_URL_PLACEHOLDER) {
        return Promise.reject(
          new HttpError('http', `Formulario sin configurar: ${FORM_URL_PLACEHOLDER}`)
        );
      }
      return request<void>(contactEndpoint, { method: 'POST', body: payload });
    },
    // Only clear the fields on success — on error, the person should not
    // lose what they typed.
    onSuccess: () => {
      formRef.current?.reset();
      setHoneypot('');
      setDescriptionLength(0);
      setClientError(null);
    },
  });

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (honeypot) return;

    const form = new FormData(event.currentTarget);
    // Trim before validating/sending so whitespace-only input (e.g. a
    // description that's just spaces) can't slip past required/minLength
    // checks disguised as "real" content.
    const email = String(form.get('email') ?? '').trim();
    const description = String(form.get('description') ?? '').trim();

    // Everything below is UX only: it lets us show an error instantly
    // instead of waiting on a round-trip. It is NOT a security barrier —
    // anyone can bypass this form and POST straight to the endpoint.
    if (!EMAIL_PATTERN.test(email)) {
      setClientError(m.contact_form_error_email_invalid());
      return;
    }
    if (description.length < MIN_DESCRIPTION_LENGTH) {
      setClientError(m.contact_form_error_description_too_short());
      return;
    }
    setClientError(null);
    mutation.mutate({
      email,
      description,
      company: String(form.get('company') ?? ''),
    });
  }

  return (
    <form ref={formRef} onSubmit={handleSubmit} className="w-full">
      <div className="flex flex-col gap-5 rounded-3xl border border-brand-200 bg-white p-8 shadow-sm">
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
            onChange={() => setClientError(null)}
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
            name="description"
            required
            minLength={MIN_DESCRIPTION_LENGTH}
            maxLength={MAX_DESCRIPTION_LENGTH}
            rows={4}
            placeholder={m.contact_form_description_placeholder()}
            onChange={(event) => {
              setDescriptionLength(event.target.value.length);
              setClientError(null);
            }}
            className="w-full resize-y rounded-xl border border-brand-200 bg-brand-100/50 px-4 py-3 text-brand-900 placeholder:text-brand-800 transition-colors focus:border-brand-700 focus:ring-2 focus:ring-brand-700/20 focus:outline-none"
          />
        </div>

        <div className="absolute -left-[9999px] h-0 w-0 overflow-hidden" aria-hidden="true">
          <label htmlFor={honeypotId}>Leave this field empty</label>
          <input
            id={honeypotId}
            name="company"
            type="text"
            tabIndex={-1}
            autoComplete="off"
            value={honeypot}
            onChange={(event) => setHoneypot(event.target.value)}
          />
        </div>

        <motion.button
          type="submit"
          disabled={mutation.isPending}
          whileTap={shouldReduceMotion ? undefined : tapScale}
          className="flex w-full items-center justify-center gap-2 rounded-full py-3.5 font-label text-sm font-semibold tracking-wide text-white uppercase shadow-sm transition-opacity hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-60"
          style={{
            background: 'linear-gradient(135deg, var(--color-flame-400), var(--color-flame-500))',
          }}
        >
          {mutation.isPending ? (
            <Loader2 className="h-4 w-4 animate-spin" aria-hidden />
          ) : (
            <Send className="h-4 w-4" aria-hidden />
          )}
          {mutation.isPending ? m.contact_form_submitting() : m.contact_form_submit()}
        </motion.button>

        <p role="status" aria-live="polite" className="flex items-center gap-2 text-sm">
          {clientError && (
            <>
              <AlertCircle className="h-4 w-4 shrink-0 text-danger" aria-hidden />
              <span className="text-brand-900">{clientError}</span>
            </>
          )}
          {!clientError && mutation.isSuccess && (
            <>
              <CheckCircle2 className="h-4 w-4 shrink-0 text-brand-700" aria-hidden />
              <span className="text-brand-900">{m.contact_form_success()}</span>
            </>
          )}
          {!clientError && mutation.isError && (
            <>
              <AlertCircle className="h-4 w-4 shrink-0 text-danger" aria-hidden />
              <span className="text-brand-900">{errorMessage(mutation.error)}</span>
            </>
          )}
        </p>
      </div>
    </form>
  );
}
