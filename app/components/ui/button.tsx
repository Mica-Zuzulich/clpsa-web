import { cva, type VariantProps } from 'class-variance-authority';
import type { ComponentProps } from 'react';

import { cn } from '~/lib/utils';

export const buttonVariants = cva(
  'inline-flex items-center justify-center gap-2 rounded-lg font-medium whitespace-nowrap transition-colors disabled:pointer-events-none disabled:opacity-50',
  {
    variants: {
      variant: {
        primary: 'bg-secondary-500 text-white hover:bg-secondary-600',
        outline: 'border border-border text-foreground hover:bg-surface',
        ghost: 'text-foreground hover:bg-surface',
      },
      size: {
        sm: 'h-9 px-3 text-sm',
        md: 'h-11 px-5 text-sm',
        lg: 'h-12 px-6 text-base',
      },
    },
    defaultVariants: {
      variant: 'primary',
      size: 'md',
    },
  }
);

type ButtonProps = ComponentProps<'button'> & VariantProps<typeof buttonVariants>;

export function Button({ className, variant, size, ...props }: ButtonProps) {
  return <button className={cn(buttonVariants({ variant, size }), className)} {...props} />;
}

/**
 * Botón redondeado de las secciones de la home (como la referencia):
 * `accent` = celeste sobre fondos oscuros, `dark` = azul marino sobre fondos celestes.
 */
export function pillButton(tone: 'accent' | 'dark' = 'accent') {
  return cn(
    'inline-flex items-center justify-center rounded-full px-9 py-3.5 font-display text-[13px] font-bold tracking-wider whitespace-nowrap uppercase text-white transition-colors',
    tone === 'accent' ? 'bg-brand-700 hover:bg-brand-800' : 'bg-brand-950 hover:bg-brand-900'
  );
}
