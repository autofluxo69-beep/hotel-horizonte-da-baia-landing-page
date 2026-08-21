import { MapPin, Clock, Phone, Instagram, Facebook } from 'lucide-react'
import HorizonDivider from './HorizonDivider'
import { HOTEL_WHATSAPP_NUMBER } from '../utils/whatsapp'

const CONTACT_ITEMS = [
  {
    icon: MapPin,
    title: 'Endereço',
    detail: 'Avenida 4 de Fevereiro, Marginal de Luanda, Angola',
  },
  {
    icon: Clock,
    title: 'Horário da Receção',
    detail: 'Receção 24 horas, todos os dias da semana',
  },
  {
    icon: Phone,
    title: 'Telefone / WhatsApp',
    detail: '+244 923 000 000',
  },
]

export default function Contact() {
  return (
    <section id="contacto" className="mx-auto max-w-7xl px-5 py-20 sm:px-8 sm:py-28">
      <div className="mx-auto max-w-xl text-center">
        <span className="font-body text-xs uppercase tracking-[0.2em] text-gold">Contacto</span>
        <h2 className="mt-3 font-display text-3xl text-ivory sm:text-4xl">Como Chegar</h2>
        <p className="mt-4 font-body text-sm leading-relaxed text-ivory-muted sm:text-base">
          Estamos à sua espera na Marginal de Luanda, a poucos minutos do centro da cidade.
        </p>
      </div>

      <HorizonDivider className="my-10" />

      <div className="grid gap-6 lg:grid-cols-[1fr_1.2fr]">
        <div className="flex flex-col gap-4">
          {CONTACT_ITEMS.map((item) => (
            <div
              key={item.title}
              className="flex items-start gap-4 rounded-2xl border border-navy-line bg-navy-card p-5"
            >
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-gold/10">
                <item.icon className="h-5 w-5 text-gold" strokeWidth={1.75} />
              </span>
              <div>
                <p className="font-body text-sm font-semibold text-ivory">{item.title}</p>
                <p className="mt-1 font-body text-sm text-ivory-muted">{item.detail}</p>
              </div>
            </div>
          ))}

          <div className="flex items-center gap-3 rounded-2xl border border-navy-line bg-navy-card p-5">
            <a
              href={`https://wa.me/${HOTEL_WHATSAPP_NUMBER}`}
              target="_blank"
              rel="noopener noreferrer"
              className="flex h-10 w-10 items-center justify-center rounded-full bg-gold/10 text-gold transition-colors hover:bg-gold hover:text-navy-deep"
              aria-label="Contactar via WhatsApp"
            >
              <Phone className="h-5 w-5" strokeWidth={1.75} />
            </a>
            <a
              href="https://instagram.com"
              target="_blank"
              rel="noopener noreferrer"
              className="flex h-10 w-10 items-center justify-center rounded-full bg-gold/10 text-gold transition-colors hover:bg-gold hover:text-navy-deep"
              aria-label="Instagram do hotel"
            >
              <Instagram className="h-5 w-5" strokeWidth={1.75} />
            </a>
            <a
              href="https://facebook.com"
              target="_blank"
              rel="noopener noreferrer"
              className="flex h-10 w-10 items-center justify-center rounded-full bg-gold/10 text-gold transition-colors hover:bg-gold hover:text-navy-deep"
              aria-label="Facebook do hotel"
            >
              <Facebook className="h-5 w-5" strokeWidth={1.75} />
            </a>
          </div>
        </div>

        <div className="min-h-[320px] overflow-hidden rounded-2xl border border-navy-line">
          <iframe
            title="Localização do Hotel Horizonte da Baía"
            src="https://www.google.com/maps?q=Marginal%20de%20Luanda%2C%20Angola&output=embed"
            className="h-full w-full min-h-[320px]"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
        </div>
      </div>
    </section>
  )
}
