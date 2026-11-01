import { Link, type LinkProps } from 'react-router';

import { localizeHref } from '~/paraglide/runtime';

type LocaleLinkProps = Omit<LinkProps, 'to'> & {
  /** Locale-agnostic path, e.g. '/' or '/#services'. */
  to: string;
};

/**
 * `Link` that prefixes the active locale. Paraglide resolves the locale from
 * the URL in the browser and from the prerender override at build time, so
 * callers never pass one explicitly.
 */
export function LocaleLink({ to, ...props }: LocaleLinkProps) {
  return <Link to={localizeHref(to)} {...props} />;
}
