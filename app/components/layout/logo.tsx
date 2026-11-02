import { cn } from '~/lib/utils';

type LogoVariant = 'default' | 'light';

/**
 * Logo de Construcciones La Plata S.A. (public/assets/logo-clp.webp, con el
 * .png de respaldo). El texto del logo es azul marino, así que sobre fondos
 * oscuros (`variant="light"`: portada y footer) va dentro de una tarjeta blanca.
 */
export function Logo({
  className,
  variant = 'default',
}: {
  className?: string;
  variant?: LogoVariant;
}) {
  return (
    <span
      className={cn(
        'inline-flex items-center',
        variant === 'light' && 'rounded-md bg-white px-2 py-1',
        className
      )}
    >
      <picture>
        <source srcSet="/assets/logo-clp.webp" type="image/webp" />
        <img
          src="/assets/logo-clp.png"
          alt="Construcciones La Plata S.A."
          width={800}
          height={729}
          className="h-14 w-auto sm:h-16"
        />
      </picture>
    </span>
  );
}
