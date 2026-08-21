import { Sparkles } from 'lucide-react'

export default function About() {
  return (
    <section id="sobre" className="bg-navy-deep py-20 sm:py-28">
      <div className="mx-auto grid max-w-7xl items-center gap-10 px-5 sm:px-8 lg:grid-cols-2 lg:gap-16">
        <div className="overflow-hidden rounded-[1.75rem] border border-navy-line">
          <img
            src="https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?w=1200&q=80&auto=format&fit=crop"
            alt="Área comum do Hotel Horizonte da Baía"
            className="h-[360px] w-full object-cover sm:h-[440px]"
          />
        </div>

        <div>
          <span className="flex items-center gap-2 font-body text-xs uppercase tracking-[0.2em] text-gold">
            <Sparkles className="h-4 w-4" strokeWidth={1.75} />
            Sobre o Horizonte da Baía
          </span>
          <h2 className="mt-3 font-display text-3xl text-ivory sm:text-4xl">
            Hospitalidade genuína, à beira do Atlântico
          </h2>
          <p className="mt-5 font-body text-sm leading-relaxed text-ivory-muted sm:text-base">
            Instalado na Marginal de Luanda, o Horizonte da Baía nasceu para oferecer aos
            seus hóspedes muito mais do que um quarto: um ponto de referência para
            negócios, descanso e boas memórias na capital angolana.
          </p>
          <p className="mt-4 font-body text-sm leading-relaxed text-ivory-muted sm:text-base">
            A nossa equipa cuida de cada detalhe, do check-in ao check-out, para que a
            única preocupação do hóspede seja aproveitar a vista.
          </p>

          <div className="my-8 h-px w-32 bg-gradient-to-r from-gold to-transparent" aria-hidden="true" />

          <div className="grid grid-cols-2 gap-6">
            <div>
              <p className="font-display text-2xl text-gold">12</p>
              <p className="font-body text-xs text-ivory-muted">Anos a receber viajantes</p>
            </div>
            <div>
              <p className="font-display text-2xl text-gold">+8.000</p>
              <p className="font-body text-xs text-ivory-muted">Hóspedes acolhidos</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
