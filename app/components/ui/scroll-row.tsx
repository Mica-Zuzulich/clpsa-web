import { ChevronLeft, ChevronRight } from 'lucide-react';
import { useRef, type ReactNode } from 'react';

import { cn } from '~/lib/utils';
import { m } from '~/paraglide/messages';

/**
 * Carrusel horizontal con scroll-snap y flechas (como los carruseles de la
 * referencia). Los hijos deben tener el ancho que se quiere por tarjeta.
 */
export function ScrollRow({
  children,
  className,
  arrowsClassName,
}: {
  children: ReactNode;
  className?: string;
  arrowsClassName?: string;
}) {
  const track = useRef<HTMLUListElement>(null);

  const scrollByCard = (direction: 1 | -1) => {
    const el = track.current;
    if (!el) return;
    const card = el.firstElementChild as HTMLElement | null;
    const step = (card?.offsetWidth ?? el.clientWidth) + 30;
    el.scrollBy({ left: direction * step, behavior: 'smooth' });
  };

  const arrow =
    'flex h-10 w-10 items-center justify-center border border-current transition-colors hover:bg-brand-500 hover:border-brand-500 hover:text-white';

  return (
    <div className="relative">
      <ul
        ref={track}
        className={cn(
          'flex snap-x snap-mandatory gap-[30px] overflow-x-auto scroll-smooth pb-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden',
          className
        )}
      >
        {children}
      </ul>
      <div className={cn('mt-6 flex gap-2', arrowsClassName)}>
        <button
          type="button"
          onClick={() => scrollByCard(-1)}
          aria-label={m.carousel_scroll_prev()}
          className={arrow}
        >
          <ChevronLeft className="h-5 w-5" aria-hidden />
        </button>
        <button
          type="button"
          onClick={() => scrollByCard(1)}
          aria-label={m.carousel_scroll_next()}
          className={arrow}
        >
          <ChevronRight className="h-5 w-5" aria-hidden />
        </button>
      </div>
    </div>
  );
}
