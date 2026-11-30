import { useEffect, useState } from 'react';

import { WhatsAppIcon, whatsappHref } from '~/components/layout/social-icons';
import { cn } from '~/lib/utils';
import { m } from '~/paraglide/messages';

const SHOW_AFTER_PX = 300;

/**
 * Botón flotante de WhatsApp (abajo a la derecha). Solo un enlace wa.me: sin
 * scripts externos, así que la CSP no necesita cambios. Aparece al bajar y
 * queda por debajo del header (z-40). Sin número configurado no se renderiza.
 */
export function WhatsAppFloat() {
  const href = whatsappHref();
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > SHOW_AFTER_PX);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  if (!href) return null;

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={m.whatsapp_float_label()}
      tabIndex={visible ? undefined : -1}
      aria-hidden={visible ? undefined : true}
      className={cn(
        'fixed right-4 bottom-4 z-30 flex h-14 w-14 items-center justify-center rounded-full bg-whatsapp text-white shadow-lg shadow-black/25 transition-[opacity,transform,background-color] duration-300 hover:bg-whatsapp-dark focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-whatsapp sm:right-6 sm:bottom-6 motion-reduce:transition-none',
        visible
          ? 'translate-y-0 opacity-100'
          : 'pointer-events-none translate-y-4 opacity-0 motion-reduce:translate-y-0'
      )}
    >
      <WhatsAppIcon className="h-7 w-7" />
    </a>
  );
}
