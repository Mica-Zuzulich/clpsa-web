import { pillButton } from '~/components/ui/button';
import { m } from '~/paraglide/messages';

// TODO(CLPSA): foto real de la empresa u obra (ponerla en public/ y cambiar la ruta).
const ABOUT_PHOTO = '/pexels-markus-winkler-1430818-30885764.jpg';

/** Introducción: fondo azul marino, texto a la izquierda y foto a la derecha. */
export function About() {
  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="scroll-mt-20 bg-brand-950 py-[30px]"
    >
      <div className="grid items-center lg:grid-cols-2">
        <div className="mx-auto w-full max-w-[540px] px-6 py-12 lg:px-[5%]">
          <p className="font-display text-sm font-semibold tracking-[0.2em] text-brand-500 uppercase">
            {m.about_eyebrow()}
          </p>
          <h2
            id="about-heading"
            className="mt-4 text-4xl leading-tight font-extralight text-white sm:text-5xl"
          >
            <span className="text-brand-500">{m.about_title_1()}</span>
            <br />
            <strong className="font-extrabold">{m.about_title_2()}</strong>{' '}
            <span className="text-brand-500">{m.about_title_3()}</span>
          </h2>
          <p className="mt-6 text-base leading-relaxed text-white/80">{m.about_body_1()}</p>
          <a href="#work" className={`${pillButton('accent')} mt-8`}>
            {m.about_cta()}
          </a>
        </div>

        <img
          src={ABOUT_PHOTO}
          alt=""
          width={660}
          height={440}
          loading="lazy"
          className="mx-auto h-full max-h-[560px] w-full max-w-[660px] object-cover"
        />
      </div>
    </section>
  );
}
