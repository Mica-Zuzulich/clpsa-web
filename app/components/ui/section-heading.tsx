import type { ReactNode } from 'react';

import { cn } from '~/lib/utils';

/**
 * Encabezado de sección: línea celeste corta, etiqueta en mayúsculas pequeña y
 * título grande (parte liviana + parte en negrita). `tone="dark"` es para
 * fondos oscuros.
 */
export function SectionHeading({
  id,
  eyebrow,
  light,
  strong,
  tone = 'light',
  align = 'center',
  as: Tag = 'h2',
  className,
}: {
  id?: string;
  eyebrow: string;
  light?: ReactNode;
  strong?: ReactNode;
  tone?: 'light' | 'dark';
  align?: 'left' | 'center';
  as?: 'h1' | 'h2';
  className?: string;
}) {
  return (
    <div
      className={cn(align === 'center' ? 'mx-auto max-w-3xl text-center' : 'max-w-3xl', className)}
    >
      <div
        aria-hidden
        className={cn('h-[3px] w-16 bg-brand-500', align === 'center' && 'mx-auto')}
      />
      <p
        className={cn(
          'mt-5 font-display text-sm font-semibold tracking-[0.2em] uppercase',
          tone === 'dark' ? 'text-brand-500' : 'text-brand-700'
        )}
      >
        {eyebrow}
      </p>
      <Tag
        id={id}
        className={cn(
          'mt-3 text-4xl leading-tight font-extralight sm:text-5xl',
          tone === 'dark' ? 'text-white' : 'text-brand-950'
        )}
      >
        {light}
        {light && strong ? ' ' : null}
        {strong ? <strong className="font-extrabold">{strong}</strong> : null}
      </Tag>
    </div>
  );
}
