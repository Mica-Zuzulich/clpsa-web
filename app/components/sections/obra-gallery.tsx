import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';

import { obraPhoto } from '~/lib/obras';
import { m } from '~/paraglide/messages';

type GalleryObra = { slug: string; name: string; photos: number };

const photoFile = (n: number) => `${String(n).padStart(2, '0')}.webp`;

/** Galería de una obra en un <dialog> nativo (Esc cierra, el foco vuelve a la tarjeta). */
export function Gallery({ obra, onClose }: { obra: GalleryObra; onClose: () => void }) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [index, setIndex] = useState(1);

  useEffect(() => {
    dialogRef.current?.showModal();
  }, []);

  const go = (delta: number) =>
    setIndex((current) => ((current - 1 + delta + obra.photos) % obra.photos) + 1);

  return (
    <dialog
      ref={dialogRef}
      onClose={onClose}
      onClick={(event) => {
        if (event.target === dialogRef.current) dialogRef.current?.close();
      }}
      onKeyDown={(event) => {
        if (event.key === 'ArrowLeft') go(-1);
        if (event.key === 'ArrowRight') go(1);
      }}
      aria-label={obra.name}
      className="m-auto w-[min(1100px,95vw)] bg-black p-0 text-white backdrop:bg-black/80"
    >
      <img
        src={obraPhoto(obra.slug, photoFile(index))}
        alt={m.gallery_photo_label({ name: obra.name, index, total: obra.photos })}
        className="max-h-[80vh] w-full object-contain"
      />
      <div className="flex items-center justify-between gap-4 px-4 py-3">
        <p className="font-display text-sm font-semibold">
          {obra.name} · {index}/{obra.photos}
        </p>
        <div className="flex items-center gap-1">
          <button
            type="button"
            onClick={() => go(-1)}
            aria-label={m.gallery_prev()}
            className="p-2 hover:text-brand-400"
          >
            <ChevronLeft className="h-6 w-6" aria-hidden />
          </button>
          <button
            type="button"
            onClick={() => go(1)}
            aria-label={m.gallery_next()}
            className="p-2 hover:text-brand-400"
          >
            <ChevronRight className="h-6 w-6" aria-hidden />
          </button>
          <button
            type="button"
            onClick={() => dialogRef.current?.close()}
            aria-label={m.gallery_close()}
            className="p-2 hover:text-brand-400"
          >
            <X className="h-6 w-6" aria-hidden />
          </button>
        </div>
      </div>
    </dialog>
  );
}
