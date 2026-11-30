import { index, route, type RouteConfig } from '@react-router/dev/routes';

export default [
  // `/` is not a content page: it resolves a locale and forwards. Hosts that
  // support redirect rules (e.g. Apache .htaccess) can handle it there — this
  // route is the fallback for those that do not.
  index('routes/locale-redirect.tsx'),
  route(':locale', 'routes/locale-layout.tsx', [
    index('routes/home.tsx'),
    route('services', 'routes/services.tsx'),
    route('work', 'routes/work.tsx'),
    route('about', 'routes/about.tsx'),
    route('clients', 'routes/clients.tsx'),
    route('track-record', 'routes/track-record.tsx'),
    route('facilities', 'routes/facilities.tsx'),
    route('equipment', 'routes/equipment.tsx'),
    route('contact', 'routes/contact.tsx'),
    // Retorno de Web3Forms: sin menú ni sitemap.
    route('gracias', 'routes/thanks.tsx'),
  ]),
  route('*', 'routes/not-found.tsx'),
] satisfies RouteConfig;
