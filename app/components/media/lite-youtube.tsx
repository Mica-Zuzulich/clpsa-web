import { useState } from 'react';

import { cn } from '~/lib/utils';

type LiteYouTubeProps = {
  videoId: string;
  title: string;
  className?: string;
};

/**
 * Click-to-load YouTube facade.
 *
 * A live `<iframe>` pulls roughly a megabyte of third-party JavaScript and sets
 * tracking cookies before the visitor has decided to watch anything. This
 * renders the poster image instead and only mounts the real player on
 * interaction. `youtube-nocookie.com` keeps the deferred load cookie-light.
 */
export function LiteYouTube({ videoId, title, className }: LiteYouTubeProps) {
  const [activated, setActivated] = useState(false);

  const poster = `https://i.ytimg.com/vi/${videoId}/hqdefault.jpg`;
  const embed = `https://www.youtube-nocookie.com/embed/${videoId}?autoplay=1&rel=0`;

  return (
    <div
      className={cn(
        'relative aspect-video w-full overflow-hidden rounded-xl bg-ink-950',
        className
      )}
    >
      {activated ? (
        <iframe
          src={embed}
          title={title}
          loading="lazy"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
          className="absolute inset-0 h-full w-full border-0"
        />
      ) : (
        <button
          type="button"
          onClick={() => setActivated(true)}
          className="group absolute inset-0 h-full w-full cursor-pointer"
        >
          <img
            src={poster}
            alt=""
            width={480}
            height={360}
            loading="lazy"
            decoding="async"
            className="h-full w-full object-cover transition-opacity group-hover:opacity-80"
          />
          <span className="sr-only">{title}</span>
          <span
            aria-hidden
            className="absolute top-1/2 left-1/2 flex h-16 w-16 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-primary text-primary-foreground shadow-lg transition-transform group-hover:scale-110"
          >
            <svg viewBox="0 0 24 24" fill="currentColor" className="ml-1 h-7 w-7">
              <path d="M8 5v14l11-7z" />
            </svg>
          </span>
        </button>
      )}
    </div>
  );
}
