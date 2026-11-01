import type { ComponentProps } from 'react';

import { cn } from '~/lib/utils';

type ImageProps = Omit<ComponentProps<'img'>, 'src' | 'width' | 'height' | 'loading'> & {
  src: string;
  /** Intrinsic pixel dimensions. Required — they are what prevent layout shift. */
  width: number;
  height: number;
  alt: string;
  /** Set on the LCP image only. Anything above the fold that is not the LCP costs bandwidth. */
  priority?: boolean;
  /** Optional modern-format source, e.g. an AVIF sibling of a PNG. */
  avifSrc?: string;
  webpSrc?: string;
};

/**
 * There is no build-time image optimizer in a static build, so the contract is
 * explicit: callers commit pre-compressed assets and pass real dimensions.
 * This wrapper exists to make lazy loading, async decoding, and an
 * aspect-ratio box the default rather than something each caller remembers.
 */
export function Image({
  src,
  avifSrc,
  webpSrc,
  width,
  height,
  alt,
  priority = false,
  className,
  ...props
}: ImageProps) {
  const img = (
    <img
      src={src}
      width={width}
      height={height}
      alt={alt}
      loading={priority ? 'eager' : 'lazy'}
      decoding={priority ? 'sync' : 'async'}
      fetchPriority={priority ? 'high' : undefined}
      className={cn('h-auto max-w-full', className)}
      {...props}
    />
  );

  if (!avifSrc && !webpSrc) return img;

  return (
    <picture>
      {avifSrc && <source srcSet={avifSrc} type="image/avif" />}
      {webpSrc && <source srcSet={webpSrc} type="image/webp" />}
      {img}
    </picture>
  );
}
