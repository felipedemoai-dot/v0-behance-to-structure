const JURY = [
  { name: 'Effie', country: 'Chile' },
  { name: 'PHNX', country: 'USA' },
  { name: 'WINA', country: 'Colombia' },
  { name: 'FICE', country: 'Mexico' },
  { name: 'FIAP', country: 'Argentina' },
  { name: 'AD STARS', country: 'Corea' },
  { name: 'ACHAP', country: 'Chile' },
  { name: 'WAVE', country: 'Brasil' },
]

export function AboutSection() {
  return (
    <section id="sobre" className="px-5 py-20 md:px-8 md:py-32">
      <div className="mx-auto max-w-[1500px]">
        <div className="mb-10 flex items-end justify-between border-b border-border pb-5 md:mb-16">
          <h2 className="text-3xl font-bold uppercase tracking-tight md:text-5xl">
            Sobre mí
          </h2>
          <span className="font-serif text-sm italic text-muted-foreground md:text-base">
            (04) perfil
          </span>
        </div>

        <div className="grid grid-cols-1 gap-10 md:grid-cols-12 md:gap-12">
          {/* Image */}
          <div className="md:col-span-5">
            <div className="relative aspect-[4/5] overflow-hidden bg-muted">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/images/about.png"
                alt="Felipe Gaete Vilches, Director Creativo"
                className="h-full w-full object-cover"
              />
            </div>
          </div>

          {/* Text */}
          <div className="flex flex-col md:col-span-7">
            <p className="max-w-2xl text-pretty text-xl font-semibold leading-snug tracking-tight md:text-3xl">
              Director Creativo con 25 años liderando estrategia creativa y
              ejecución integrada para marcas regionales y globales en agencias
              de red internacional.
            </p>

            <p className="mt-6 max-w-xl text-pretty text-sm leading-relaxed text-muted-foreground">
              He dirigido equipos multidisciplinarios —ATL, digital, social y
              producción— y gestionado cuentas de primer nivel para Falabella,
              P&amp;G y Unilever, con experiencia en coordinación regional entre
              mercados de América Latina. Mi carrera incluye Ogilvy, Leo Burnett,
              Prolam Y&amp;R (VML), Promoplan y consultoría independiente.
            </p>

            {/* Recognition */}
            <div className="mt-10 border-t border-border pt-8">
              <h3 className="font-serif text-sm italic text-muted-foreground">
                Jurado Creativo Internacional
              </h3>
              <ul className="mt-4 grid grid-cols-2 gap-x-4 gap-y-4 sm:grid-cols-4">
                {JURY.map((j) => (
                  <li key={`${j.name}-${j.country}`} className="flex flex-col gap-0.5">
                    <span className="text-base font-semibold text-foreground">
                      {j.name}
                    </span>
                    <span className="text-xs uppercase tracking-wide text-muted-foreground">
                      {j.country}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        {/* Philosophy quote */}
        <figure className="mt-20 border-t border-border pt-10 md:mt-32">
          <blockquote className="max-w-5xl text-pretty text-2xl font-bold leading-tight tracking-tight md:text-5xl">
            En una crisis de confianza, no se trata de ganarla.{' '}
            <span className="font-serif font-normal italic text-change">
              Se trata de merecerla.
            </span>
          </blockquote>
          <figcaption className="mt-6 text-sm uppercase tracking-wide text-muted-foreground">
            Felipe Gaete Vilches
          </figcaption>
        </figure>
      </div>
    </section>
  )
}
