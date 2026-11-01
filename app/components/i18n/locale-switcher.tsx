import { useLocation } from 'react-router';

import { localeLabels, locales } from '~/lib/i18n/locales';
import { localeFromPathname, rememberLocale, switchLocalePath } from '~/lib/i18n/runtime';
import { cn } from '~/lib/utils';
import { m } from '~/paraglide/messages';

/**
 * Plain anchors, not `Link`: switching locale must be a full document
 * navigation so the whole tree re-renders against the new locale and the
 * prerendered HTML for that locale is served.
 */
type LocaleSwitcherVariant = 'default' | 'light';

export function LocaleSwitcher({
  className,
  variant = 'default',
}: {
  className?: string;
  variant?: LocaleSwitcherVariant;
}) {
  const { pathname, hash } = useLocation();
  const active = localeFromPathname(pathname);

  return (
    <nav aria-label={m.lang_switch_label()} className={cn('flex items-center gap-1', className)}>
      {locales.map((locale) => (
        <a
          key={locale}
          href={`${switchLocalePath(pathname, locale)}${hash}`}
          hrefLang={locale}
          aria-current={locale === active ? 'true' : undefined}
          onClick={() => rememberLocale(locale)}
          className={cn(
            'rounded-md px-2 py-1 text-sm font-medium transition-colors',
            variant === 'light'
              ? locale === active
                ? 'bg-white/15 text-white'
                : 'text-white/70 hover:text-white'
              : locale === active
                ? 'bg-surface text-foreground'
                : 'text-muted-foreground hover:text-foreground'
          )}
        >
          <span className="sr-only">{localeLabels[locale]}</span>
          <span aria-hidden>{locale.toUpperCase()}</span>
        </a>
      ))}
    </nav>
  );
}
