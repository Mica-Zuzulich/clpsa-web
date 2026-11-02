import '@fontsource-variable/manrope';
import '@fontsource/open-sans/400.css';
import '@fontsource/open-sans/600.css';
import './app.css';

import type { ReactNode } from 'react';
import {
  isRouteErrorResponse,
  Links,
  Meta,
  Outlet,
  Scripts,
  ScrollRestoration,
  useLocation,
} from 'react-router';

import { networkPolicy } from '~/lib/csp';
import { QueryProvider } from '~/lib/query/query-provider';
import { localeFromPathname, setPrerenderLocale } from '~/lib/i18n/runtime';
import { m } from '~/paraglide/messages';
import { getTextDirection } from '~/paraglide/runtime';

export function Layout({ children }: { children: ReactNode }) {
  const { pathname } = useLocation();
  const locale = localeFromPathname(pathname);

  // Runs before children render, so message lookups below resolve against the
  // right locale during prerender.
  setPrerenderLocale(locale);

  return (
    // Not forcing `.dark` here anymore: every section already paints its own
    // explicit background (hero/footer dark, services/industries/etc light),
    // so the global dark tokens only ever surfaced as a near-black body
    // color showing through animation/layout gaps between sections. The
    // `:root` (light) tokens are the real, coherent base theme.
    <html lang={locale} dir={getTextDirection()}>
      <head>
        <meta charSet="utf-8" />
        {/* Before any link or script: a meta CSP only governs what follows it.
            Production only — dev's HMR websocket isn't in the allowlist. */}
        {import.meta.env.PROD ? (
          <meta httpEquiv="Content-Security-Policy" content={networkPolicy()} />
        ) : null}
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <link rel="icon" href="/favicon.ico" sizes="48x48" />
        <link rel="icon" type="image/png" sizes="32x32" href="/favicon-32.png" />
        <link rel="apple-touch-icon" href="/apple-touch-icon.png" />
        <link rel="manifest" href="/site.webmanifest" />
        {/* Literal hex, not a var() reference — this meta tag is read by the
            browser chrome (status bar/tab color), not CSS, so it can't
            resolve custom properties. Kept in sync with `--color-brand-950`
            in app.css by hand. */}
        <meta name="theme-color" content="#071e32" />
        <Meta />
        <Links />
      </head>
      <body className="min-h-dvh bg-background text-foreground">
        {children}
        <ScrollRestoration />
        <Scripts />
      </body>
    </html>
  );
}

export default function App() {
  return (
    <QueryProvider>
      <Outlet />
    </QueryProvider>
  );
}

export function ErrorBoundary({ error }: { error: unknown }) {
  const isNotFound = isRouteErrorResponse(error) && error.status === 404;

  return (
    <main className="mx-auto flex min-h-dvh max-w-2xl flex-col items-center justify-center gap-4 px-6 text-center">
      <h1 className="text-3xl font-bold">{isNotFound ? '404' : '500'}</h1>
      <p className="text-lg font-semibold">{isNotFound ? m.not_found_title() : m.error_title()}</p>
      <p className="text-muted-foreground">
        {isNotFound ? m.not_found_description() : m.error_description()}
      </p>
      {isNotFound ? (
        <a className="text-primary underline underline-offset-4" href="/">
          {m.not_found_cta()}
        </a>
      ) : (
        <button
          type="button"
          onClick={() => window.location.reload()}
          className="text-primary underline underline-offset-4"
        >
          {m.error_cta()}
        </button>
      )}
      {import.meta.env.DEV && error instanceof Error ? (
        <pre className="mt-6 max-w-full overflow-x-auto rounded-md bg-surface p-4 text-left text-xs">
          {error.stack}
        </pre>
      ) : null}
    </main>
  );
}
