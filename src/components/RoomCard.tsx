import {
  Wifi,
  Snowflake,
  Coffee,
  Waves,
  Building2,
  ShieldCheck,
  Tv,
  ShowerHead,
  DoorOpen,
  BellRing,
  Users,
  type LucideIcon,
} from 'lucide-react'
import type { Room, Amenity } from '../types'
import { formatKwanza } from '../utils/formatters'

const AMENITY_CONFIG: Record<Amenity, { icon: LucideIcon; label: string }> = {
  wifi: { icon: Wifi, label: 'Wi-Fi gratuito' },
  'ar-condicionado': { icon: Snowflake, label: 'Ar condicionado' },
  'pequeno-almoco': { icon: Coffee, label: 'Pequeno-almoço incluído' },
  'vista-mar': { icon: Waves, label: 'Vista para o mar' },
  'vista-cidade': { icon: Building2, label: 'Vista para a cidade' },
  cofre: { icon: ShieldCheck, label: 'Cofre digital' },
  tv: { icon: Tv, label: 'TV por cabo' },
  'casa-banho-privativa': { icon: ShowerHead, label: 'Casa de banho privativa' },
  varanda: { icon: DoorOpen, label: 'Varanda privativa' },
  'servico-quarto': { icon: BellRing, label: 'Serviço de quarto' },
}

interface RoomCardProps {
  room: Room
  onReserve: (room: Room) => void
}

export default function RoomCard({ room, onReserve }: RoomCardProps) {
  return (
    <article className="group flex flex-col overflow-hidden rounded-2xl border border-navy-line bg-navy-card transition-colors hover:border-gold/50">
      <div className="relative h-56 overflow-hidden">
        <img
          src={room.image}
          alt={room.name}
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
        <span className="absolute left-4 top-4 rounded-full bg-navy-deep/90 px-3 py-1 font-body text-xs uppercase tracking-wide text-gold backdrop-blur">
          {room.category}
        </span>
      </div>

      <div className="flex flex-1 flex-col p-6">
        <h3 className="font-display text-xl text-ivory">{room.name}</h3>
        <p className="mt-2 font-body text-sm leading-relaxed text-ivory-muted">{room.description}</p>

        <div className="mt-5 flex flex-wrap gap-x-4 gap-y-2">
          {room.amenities.map((amenity) => {
            const config = AMENITY_CONFIG[amenity]
            const Icon = config.icon
            return (
              <span
                key={amenity}
                title={config.label}
                className="flex items-center gap-1.5 font-body text-xs text-ivory-muted"
              >
                <Icon className="h-4 w-4 text-gold" strokeWidth={1.75} />
                {config.label}
              </span>
            )
          })}
        </div>

        <div className="mt-6 flex items-center gap-1.5 font-body text-xs text-ivory-muted">
          <Users className="h-4 w-4" strokeWidth={1.75} />
          Até {room.maxGuests} hóspedes
        </div>

        <div className="mt-6 flex items-center justify-between border-t border-navy-line pt-5">
          <div>
            <p className="font-mono text-lg text-gold">{formatKwanza(room.pricePerNight)}</p>
            <p className="font-body text-xs text-ivory-muted">por noite</p>
          </div>
          <button
            type="button"
            onClick={() => onReserve(room)}
            className="rounded-full bg-gold px-5 py-2.5 font-body text-sm font-semibold text-navy-deep transition-transform hover:scale-[1.03]"
          >
            Reservar Agora
          </button>
        </div>
      </div>
    </article>
  )
}
