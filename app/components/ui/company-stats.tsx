import { CountUp } from '~/components/ui/count-up';
import { cn } from '~/lib/utils';
import { m } from '~/paraglide/messages';

/**
 * Las tres cifras de la empresa (números blancos, línea celeste entre ellos) (años, proyectos, personas), con contador
 * animado. Se muestran solo en la portada y en Empresa: no repetirlas en otras
 * secciones ni en las meta descriptions. Cada rótulo se lee una sola vez (es el
 * `dt`; el número animado va en el `dd`).
 */
export function CompanyStats({ className }: { className?: string }) {
  const stats = [
    { value: m.stat_years_value(), label: m.stat_years_label() },
    { value: m.stat_works_value(), label: m.stat_works_label() },
    { value: m.stat_people_value(), label: m.stat_people_label() },
  ];

  return (
    <dl className={cn('mx-auto flex items-stretch justify-center text-white', className)}>
      {stats.map((stat, index) => (
        <div
          key={stat.label}
          className={cn(
            'flex flex-col-reverse text-center',
            index > 0 &&
              'ml-5 border-l border-brand-500/60 pl-5 sm:ml-10 sm:pl-10 md:ml-14 md:pl-14'
          )}
        >
          <dt className="mt-2 text-xs font-normal tracking-wide text-white/90 sm:text-sm">
            {stat.label}
          </dt>
          <dd className="font-display text-5xl leading-none font-extrabold text-white sm:text-6xl md:text-7xl">
            <CountUp value={stat.value} />
          </dd>
        </div>
      ))}
    </dl>
  );
}
