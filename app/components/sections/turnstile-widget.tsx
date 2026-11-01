import { forwardRef, useEffect, useImperativeHandle, useRef, useState } from 'react';

declare global {
  interface Window {
    turnstile?: {
      render: (container: HTMLElement, options: TurnstileRenderOptions) => string;
      reset: (widgetId?: string) => void;
      remove: (widgetId?: string) => void;
    };
  }
}

type TurnstileRenderOptions = {
  sitekey: string;
  size?: 'normal' | 'flexible' | 'compact';
  callback: (token: string) => void;
  'expired-callback'?: () => void;
  'error-callback'?: () => void;
};

export type TurnstileWidgetHandle = {
  reset: () => void;
};

type TurnstileWidgetProps = {
  siteKey: string;
  onToken: (token: string) => void;
  onExpire: () => void;
  onError: () => void;
};

const SCRIPT_SRC = 'https://challenges.cloudflare.com/turnstile/v0/api.js';

// Module-level so every mount after the first reuses the same in-flight (or
// resolved) load instead of injecting the <script> tag again.
let scriptLoadPromise: Promise<void> | null = null;

function loadTurnstileScript(): Promise<void> {
  if (window.turnstile) return Promise.resolve();
  if (scriptLoadPromise) return scriptLoadPromise;

  scriptLoadPromise = new Promise((resolve, reject) => {
    const script = document.createElement('script');
    script.src = SCRIPT_SRC;
    script.async = true;
    script.defer = true;
    script.onload = () => resolve();
    script.onerror = () => reject(new Error('Failed to load Turnstile script'));
    document.head.appendChild(script);
  });

  return scriptLoadPromise;
}

/**
 * Only the contact form needs Turnstile, so the widget script is injected on
 * mount here rather than in app/root.tsx's global <head> — nothing else on
 * the site pays for it.
 *
 * `size: 'flexible'` (rather than the default fixed ~300px width) lets the
 * widget shrink to the contact form's card width on mobile instead of
 * overflowing it.
 */
export const TurnstileWidget = forwardRef<TurnstileWidgetHandle, TurnstileWidgetProps>(
  function TurnstileWidget({ siteKey, onToken, onExpire, onError }, ref) {
    const containerRef = useRef<HTMLDivElement>(null);
    const widgetIdRef = useRef<string | undefined>(undefined);
    // Latest callbacks without making the render effect below depend on
    // their identity — the parent passes new closures every render.
    const callbacksRef = useRef({ onToken, onExpire, onError });
    callbacksRef.current = { onToken, onExpire, onError };
    const [scriptReady, setScriptReady] = useState(false);

    useEffect(() => {
      let cancelled = false;
      loadTurnstileScript()
        .then(() => {
          if (!cancelled) setScriptReady(true);
        })
        .catch(() => {
          if (!cancelled) callbacksRef.current.onError();
        });
      return () => {
        cancelled = true;
      };
    }, []);

    useEffect(() => {
      if (!scriptReady || !containerRef.current || !window.turnstile) return;

      const widgetId = window.turnstile.render(containerRef.current, {
        sitekey: siteKey,
        size: 'flexible',
        callback: (token) => callbacksRef.current.onToken(token),
        'expired-callback': () => callbacksRef.current.onExpire(),
        'error-callback': () => callbacksRef.current.onError(),
      });
      widgetIdRef.current = widgetId;

      return () => {
        window.turnstile?.remove(widgetId);
      };
    }, [scriptReady, siteKey]);

    useImperativeHandle(
      ref,
      () => ({
        reset: () => {
          if (widgetIdRef.current) window.turnstile?.reset(widgetIdRef.current);
        },
      }),
      []
    );

    return <div ref={containerRef} className="w-full overflow-x-auto" />;
  }
);
