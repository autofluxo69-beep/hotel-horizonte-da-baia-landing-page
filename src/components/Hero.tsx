import { ArrowRight, MapPin } from 'lucide-react'

export default function Hero() {
  return (
    <section id="inicio" className="relative overflow-hidden pt-28 sm:pt-32">
      <div className="mx-auto grid max-w-7xl items-center gap-10 px-5 pb-16 sm:px-8 lg:grid-cols-2 lg:gap-16 lg:pb-24">
        <div className="animate-rise">
          <div className="mb-5 flex items-center gap-2 text-gold">
            <MapPin className="h-4 w-4" strokeWidth={1.75} />
            <span className="font-body text-xs uppercase tracking-[0.2em]">Luanda, Angola</span>
          </div>

          <h1 className="font-display text-4xl leading-[1.1] text-ivory sm:text-5xl lg:text-6xl">
            Onde a Baía de Luanda
            <span className="block text-gold">encontra o seu descanso.</span>
          </h1>

          <p className="mt-6 max-w-md font-body text-base leading-relaxed text-ivory-muted sm:text-lg">
            Hospedagem de referência à beira-mar, com serviço atencioso e quartos pensados
            para quem viaja em negócios ou em busca de sossego junto ao Atlântico.
          </p>

          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <a
              href="#quartos"
              className="group flex items-center justify-center gap-2 rounded-full bg-gold px-7 py-3.5 font-body text-sm font-semibold text-navy-deep transition-transform hover:scale-[1.02]"
            >
              Ver Quartos
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" strokeWidth={2} />
            </a>
            <a
              href="#reservar"
              className="flex items-center justify-center rounded-full border border-ivory/20 px-7 py-3.5 font-body text-sm font-medium text-ivory transition-colors hover:border-gold hover:text-gold"
            >
              Fazer Reserva
            </a>
          </div>

          <div className="mt-12 flex flex-wrap gap-x-6 gap-y-6 sm:gap-x-10">
            <div className="min-w-0 max-w-[8.5rem]">
              <p className="font-display text-2xl text-gold sm:text-3xl">24h</p>
              <p className="font-body text-xs text-ivory-muted">Receção sempre disponível</p>
            </div>
            <div className="min-w-0 max-w-[8.5rem]">
              <p className="font-display text-2xl text-gold sm:text-3xl">4</p>
              <p className="font-body text-xs text-ivory-muted">Categorias de quarto</p>
            </div>
            <div className="min-w-0 max-w-[8.5rem]">
              <p className="font-display text-2xl text-gold sm:text-3xl">Mar</p>
              <p className="font-body text-xs text-ivory-muted">Vista direta ao Atlântico</p>
            </div>
          </div>
        </div>

        <div className="relative animate-rise [animation-delay:150ms] [animation-fill-mode:backwards]">
          <div className="absolute -inset-4 -z-10 rounded-[2rem] bg-gold/10 blur-2xl" />
          <div className="overflow-hidden rounded-[1.75rem] border border-navy-line">
            <img
              src="https://images.unsplash.com/photo-1571003123894-1f0594d2b5d9?w=1200&q=80&auto=format&fit=crop"
              alt="Fachada do Hotel Horizonte da Baía ao entardecer"
              className="h-[420px] w-full object-cover sm:h-[500px]"
            />
          </div>
          <div className="absolute -bottom-6 -left-6 hidden rounded-2xl border border-navy-line bg-navy-card/95 px-6 py-4 shadow-xl backdrop-blur sm:block">
            <p className="font-display text-lg text-ivory">A partir de</p>
            <p className="font-mono text-xl text-gold">32.000 Kz/noite</p>
          </div>
        </div>
      </div>
    </section>
  )
}
