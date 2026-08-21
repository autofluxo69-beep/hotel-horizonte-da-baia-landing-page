import {
  Waves,
  Utensils,
  Car,
  Wifi,
  Dumbbell,
  BellRing,
  ShieldCheck,
  Martini,
  type LucideIcon,
} from 'lucide-react'
import { hotelAmenities } from '../data/amenities'
import HorizonDivider from './HorizonDivider'

const ICON_MAP: Record<string, LucideIcon> = {
  waves: Waves,
  utensils: Utensils,
  car: Car,
  wifi: Wifi,
  dumbbell: Dumbbell,
  'bell-ring': BellRing,
  'shield-check': ShieldCheck,
  martini: Martini,
}

export default function Amenities() {
  return (
    <section id="servicos" className="mx-auto max-w-7xl px-5 py-20 sm:px-8 sm:py-28">
      <div className="mx-auto max-w-xl text-center">
        <span className="font-body text-xs uppercase tracking-[0.2em] text-gold">Comodidades</span>
        <h2 className="mt-3 font-display text-3xl text-ivory sm:text-4xl">Serviços do Hotel</h2>
        <p className="mt-4 font-body text-sm leading-relaxed text-ivory-muted sm:text-base">
          Tudo o que precisa para uma estadia tranquila, do primeiro ao último dia.
        </p>
      </div>

      <HorizonDivider className="my-10" />

      <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
        {hotelAmenities.map((amenity) => {
          const Icon = ICON_MAP[amenity.icon]
          return (
            <div
              key={amenity.id}
              className="flex flex-col items-center gap-3 rounded-2xl border border-navy-line bg-navy-card px-4 py-8 text-center transition-colors hover:border-gold/50"
            >
              <span className="flex h-12 w-12 items-center justify-center rounded-full bg-gold/10">
                <Icon className="h-6 w-6 text-gold" strokeWidth={1.5} />
              </span>
              <p className="font-body text-sm text-ivory">{amenity.label}</p>
            </div>
          )
        })}
      </div>
    </section>
  )
}
