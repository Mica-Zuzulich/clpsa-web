import { Building, Factory, Home, Landmark, type LucideIcon } from 'lucide-react';

import { pillButton } from '~/components/ui/button';
import { m } from '~/paraglide/messages';

type Obra = { icon: LucideIcon; title: () => string; description: () => string };

const COLUMN_A: Obra[] = [
  {
    icon: Home,
    title: () => m.project_type_residential_title(),
    description: () => m.project_type_residential_description(),
  },
  {
    icon: Building,
    title: () => m.project_type_commercial_title(),
    description: () => m.project_type_commercial_description(),
  },
];

const COLUMN_B: Obra[] = [
  {
    icon: Factory,
    title: () => m.project_type_industrial_title(),
    description: () => m.project_type_industrial_description(),
  },
  {
    icon: Landmark,
    title: () => m.project_type_institutional_title(),
    description: () => m.project_type_institutional_description(),
  },
];

function InfoBox({ obra }: { obra: Obra }) {
  const Icon = obra.icon;
  return (
    <div className="mb-10 last:mb-0">
      <Icon className="h-[60px] w-[60px] text-white" strokeWidth={1} aria-hidden />
      <h3 className="mt-5 font-display text-lg font-extrabold text-white">{obra.title()}</h3>
      <p className="mt-2 text-[15px] leading-relaxed text-white/90">{obra.description()}</p>
    </div>
  );
}

// TODO(CLPSA): foto real de obra para la primera columna (public/).
const COLUMN_PHOTO = '/pexels-yunusemresahinoglu-14780771.jpg';

/** Tres columnas: foto, columna azul y columna celeste (como "Prestaciones" de la referencia). */
export function Obras() {
  return (
    <section id="work" aria-labelledby="work-heading" className="scroll-mt-20">
      <div className="grid lg:grid-cols-3">
        <div
          aria-hidden
          className="min-h-[40vh] bg-brand-900 bg-cover bg-center lg:min-h-[25vh] lg:py-[25vh]"
          style={{ backgroundImage: `url(${COLUMN_PHOTO})` }}
        />

        <div className="bg-brand-700 p-10 sm:p-[60px]">
          <p className="font-display text-sm font-semibold tracking-[0.2em] text-white uppercase">
            {m.obras_eyebrow()}
          </p>
          <h2
            id="work-heading"
            className="mt-4 mb-10 text-3xl leading-tight font-extralight text-white sm:text-4xl"
          >
            {m.obras_title_light()}{' '}
            <strong className="font-extrabold">{m.obras_title_strong()}</strong>
          </h2>
          {COLUMN_A.map((obra) => (
            <InfoBox key={obra.title()} obra={obra} />
          ))}
        </div>

        <div className="flex flex-col bg-brand-500 p-10 sm:p-[60px]">
          <div>
            {COLUMN_B.map((obra) => (
              <InfoBox key={obra.title()} obra={obra} />
            ))}
          </div>
          <div className="mt-2">
            <a href="#contact" className={pillButton('dark')}>
              {m.obras_cta()}
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
