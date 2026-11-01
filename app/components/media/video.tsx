import type { ComponentProps } from 'react';

import { cn } from '~/lib/utils';

type Caption = {
  src: string;
  srcLang: string;
  label: string;
  default?: boolean;
};

type VideoProps = Omit<ComponentProps<'video'>, 'src' | 'children'> & {
  src: string;
  /** Poster frame. Without one the browser downloads video data just to paint a first frame. */
  poster: string;
  width: number;
  height: number;
  captions?: Caption[];
  /** Decorative background video: autoplays muted and looping, hidden from AT. */
  ambient?: boolean;
};

export function Video({
  src,
  poster,
  width,
  height,
  captions = [],
  ambient = false,
  className,
  ...props
}: VideoProps) {
  return (
    <video
      width={width}
      height={height}
      poster={poster}
      preload="none"
      playsInline
      controls={!ambient}
      autoPlay={ambient || undefined}
      muted={ambient || undefined}
      loop={ambient || undefined}
      aria-hidden={ambient || undefined}
      tabIndex={ambient ? -1 : undefined}
      className={cn('h-auto max-w-full', className)}
      {...props}
    >
      <source src={src} type="video/mp4" />
      {captions.map((caption) => (
        <track
          key={caption.srcLang}
          kind="captions"
          src={caption.src}
          srcLang={caption.srcLang}
          label={caption.label}
          default={caption.default}
        />
      ))}
    </video>
  );
}
