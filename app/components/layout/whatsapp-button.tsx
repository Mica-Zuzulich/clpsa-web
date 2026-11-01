import { motion, useReducedMotion } from 'framer-motion';

import { env } from '~/lib/env';
import { tapScale } from '~/lib/motion';
import { m } from '~/paraglide/messages';

function WhatsAppIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden className="h-7 w-7">
      <path d="M12.04 2c-5.52 0-10 4.48-10 10 0 1.82.5 3.53 1.36 5L2 22l5.2-1.36c1.42.78 3.04 1.22 4.76 1.22h.01c5.52 0 10-4.48 10-10s-4.48-10-9.93-10Zm5.87 14.24c-.25.7-1.45 1.34-2 1.42-.51.08-1.15.11-1.86-.12a17.5 17.5 0 0 1-1.7-.63c-3-1.3-4.96-4.33-5.1-4.52-.15-.2-1.22-1.62-1.22-3.09 0-1.47.77-2.19 1.04-2.49.27-.3.59-.37.79-.37h.57c.18 0 .43-.07.67.51.25.6.85 2.08.92 2.23.08.15.13.33.02.53-.1.2-.16.32-.31.5-.15.17-.31.38-.45.51-.15.15-.3.31-.13.6.17.3.77 1.27 1.65 2.06 1.14 1.02 2.1 1.33 2.4 1.48.3.15.48.13.65-.05.18-.2.75-.87.95-1.17.2-.3.4-.25.67-.15.28.1 1.75.83 2.05.98.3.15.5.22.57.35.08.13.08.75-.17 1.45Z" />
    </svg>
  );
}

export function WhatsAppButton() {
  const shouldReduceMotion = useReducedMotion();
  const href = `https://wa.me/${env.VITE_WHATSAPP_NUMBER}?text=${encodeURIComponent(
    m.whatsapp_prefill_message()
  )}`;

  return (
    <motion.a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={m.whatsapp_cta_label()}
      whileTap={shouldReduceMotion ? undefined : tapScale}
      whileHover={shouldReduceMotion ? undefined : { scale: 1.05 }}
      className="fixed right-6 bottom-6 z-50 flex h-14 w-14 items-center justify-center rounded-full bg-tertiary-500 text-white shadow-lg transition-colors hover:bg-tertiary-600"
    >
      <WhatsAppIcon />
    </motion.a>
  );
}
