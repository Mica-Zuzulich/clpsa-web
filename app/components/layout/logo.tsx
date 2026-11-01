import { cn } from '~/lib/utils';

type LogoVariant = 'default' | 'light';

/**
 * `default` sits on light/scrolled backgrounds, `light` sits on the dark
 * hero and the (always-dark) footer — both files are the designer's real
 * transparent-background SVGs, not a recolor of a single asset.
 */
const MARK_SRC: Record<LogoVariant, string> = {
  default: '/assets/hibusoft-mark-color.svg',
  light: '/assets/hibusoft-mark-on-dark.svg',
};

export function LogoMark({
  className,
  variant = 'default',
}: {
  className?: string;
  variant?: LogoVariant;
}) {
  return <img src={MARK_SRC[variant]} alt="" className={cn('h-12 w-12', className)} />;
}

export function Logo({
  className,
  variant = 'default',
}: {
  className?: string;
  variant?: LogoVariant;
}) {
  return (
    <span className={cn('inline-flex items-center gap-2.5', className)}>
      <LogoMark variant={variant} />
      <span className="font-display text-xl font-bold tracking-tight">hibusoft</span>
    </span>
  );
}
