import type { ReactNode } from 'react';

import { env, hasWhatsAppNumber } from '~/lib/env';
import { cn } from '~/lib/utils';
import { m } from '~/paraglide/messages';

const SVG = {
  viewBox: '0 0 24 24',
  'aria-hidden': true,
  className: 'h-[18px] w-[18px]',
} as const;

const STROKE = {
  ...SVG,
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 2,
  strokeLinecap: 'round',
  strokeLinejoin: 'round',
} as const;

function Item({
  href,
  label,
  placeholder,
  children,
  className,
}: {
  /** URL configurada; si falta se muestra el ícono apagado con el marcador. */
  href?: string;
  label: string;
  placeholder: string;
  children: ReactNode;
  className: string;
}) {
  const base = 'flex h-9 w-9 items-center justify-center rounded-full border transition-colors';

  if (!href) {
    const idle = className
      .split(' ')
      .filter((token) => !token.startsWith('hover:'))
      .join(' ');
    return (
      <span
        title={placeholder}
        role="img"
        aria-label={placeholder}
        className={cn(base, idle, 'cursor-default opacity-50')}
      >
        {children}
      </span>
    );
  }

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={label}
      className={cn(base, className)}
    >
      {children}
    </a>
  );
}

/**
 * Íconos sociales redondos (como la referencia). Cada uno se muestra solo si
 * está configurado: VITE_INSTAGRAM_URL, VITE_WHATSAPP_NUMBER.
 */
export function SocialIcons({
  className,
  itemClassName,
}: {
  className?: string;
  itemClassName: string;
}) {
  const whatsapp = hasWhatsAppNumber
    ? `https://wa.me/${env.VITE_WHATSAPP_NUMBER}?text=${encodeURIComponent(m.whatsapp_prefill_message())}`
    : undefined;

  return (
    <div className={cn('flex items-center gap-2', className)}>
      <Item
        href={env.VITE_INSTAGRAM_URL || undefined}
        label="Instagram"
        placeholder={m.social_placeholder_instagram()}
        className={itemClassName}
      >
        <svg {...STROKE}>
          <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
          <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
          <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
        </svg>
      </Item>
      <Item
        href={whatsapp}
        label="WhatsApp"
        placeholder={m.social_placeholder_whatsapp()}
        className={itemClassName}
      >
        <svg {...SVG} fill="currentColor">
          <path d="M12.04 2c-5.52 0-10 4.48-10 10 0 1.82.5 3.53 1.36 5L2 22l5.2-1.36c1.42.78 3.04 1.22 4.76 1.22h.01c5.52 0 10-4.48 10-10s-4.48-10-9.93-10Zm5.87 14.24c-.25.7-1.45 1.34-2 1.42-.51.08-1.15.11-1.86-.12a17.5 17.5 0 0 1-1.7-.63c-3-1.3-4.96-4.33-5.1-4.52-.15-.2-1.22-1.62-1.22-3.09 0-1.47.77-2.19 1.04-2.49.27-.3.59-.37.79-.37h.57c.18 0 .43-.07.67.51.25.6.85 2.08.92 2.23.08.15.13.33.02.53-.1.2-.16.32-.31.5-.15.17-.31.38-.45.51-.15.15-.3.31-.13.6.17.3.77 1.27 1.65 2.06 1.14 1.02 2.1 1.33 2.4 1.48.3.15.48.13.65-.05.18-.2.75-.87.95-1.17.2-.3.4-.25.67-.15.28.1 1.75.83 2.05.98.3.15.5.22.57.35.08.13.08.75-.17 1.45Z" />
        </svg>
      </Item>
    </div>
  );
}
