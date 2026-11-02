import { Building2, ClipboardList, Hammer, HardHat, Wrench, type LucideIcon } from 'lucide-react';

import { Container } from '~/components/layout/container';
import { pillButton } from '~/components/ui/button';
import { ScrollRow } from '~/components/ui/scroll-row';
import { m } from '~/paraglide/messages';

type Service = {
  icon: LucideIcon;
  tag: () => string;
  title: () => string;
};

const SERVICES: Service[] = [
  {
    icon: Building2,
    tag: () => m.service_tag_construction(),
    title: () => m.service_construction_title(),
  },
  {
    icon: Hammer,
    tag: () => m.service_tag_remodeling(),
    title: () => m.service_remodeling_title(),
  },
  {
    icon: ClipboardList,
    tag: () => m.service_tag_management(),
    title: () => m.service_management_title(),
  },
  { icon: HardHat, tag: () => m.service_tag_civil(), title: () => m.service_civil_title() },
  {
    icon: Wrench,
    tag: () => m.service_tag_maintenance(),
    title: () => m.service_maintenance_title(),
  },
];

/** Texto a la izquierda y carrusel de tarjetas (foto 16:9, etiqueta, título) a la derecha. */
export function Services() {
  return (
    <section
      id="services"
      aria-labelledby="services-heading"
      className="scroll-mt-20 bg-white py-20 md:py-28"
    >
      <Container className="max-w-7xl">
        <div className="grid items-center gap-12 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-16">
          <div className="max-w-[540px]">
            <p className="font-display text-sm font-semibold tracking-[0.2em] text-brand-500 uppercase">
              {m.services_eyebrow()}
            </p>
            <h2
              id="services-heading"
              className="mt-4 text-4xl leading-tight font-extralight text-brand-950 sm:text-5xl"
            >
              {m.services_title_light()}{' '}
              <strong className="font-extrabold">{m.services_title_strong()}</strong>
            </h2>
            <a href="#contact" className={`${pillButton('accent')} mt-8`}>
              {m.services_cta()}
            </a>
          </div>

          <ScrollRow arrowsClassName="text-brand-950">
            {SERVICES.map((service) => {
              const Icon = service.icon;
              return (
                <li key={service.title()} className="w-[78%] shrink-0 snap-start sm:w-[62%]">
                  <a href="#contact" className="group block">
                    {/* TODO(CLPSA): foto real del servicio (800×450). */}
                    <div className="flex aspect-video items-center justify-center overflow-hidden bg-brand-900">
                      <Icon
                        className="h-16 w-16 text-white/25 transition-transform duration-500 group-hover:scale-110"
                        strokeWidth={1}
                        aria-hidden
                      />
                    </div>
                    <p className="mt-5 font-display text-xs font-semibold tracking-[0.2em] text-brand-500 uppercase">
                      {service.tag()}
                    </p>
                    <h3 className="mt-1 font-display text-lg font-extrabold text-brand-950 transition-colors group-hover:text-brand-500">
                      {service.title()}
                    </h3>
                  </a>
                </li>
              );
            })}
          </ScrollRow>
        </div>
      </Container>
    </section>
  );
}
