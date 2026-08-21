import { rooms } from '../data/rooms'
import type { Room } from '../types'
import RoomCard from './RoomCard'
import HorizonDivider from './HorizonDivider'

interface RoomsProps {
  onReserve: (room: Room) => void
}

export default function Rooms({ onReserve }: RoomsProps) {
  return (
    <section id="quartos" className="mx-auto max-w-7xl px-5 py-20 sm:px-8 sm:py-28">
      <div className="mx-auto max-w-xl text-center">
        <span className="font-body text-xs uppercase tracking-[0.2em] text-gold">Acomodações</span>
        <h2 className="mt-3 font-display text-3xl text-ivory sm:text-4xl">Quartos e Suítes</h2>
        <p className="mt-4 font-body text-sm leading-relaxed text-ivory-muted sm:text-base">
          Quatro categorias pensadas para diferentes momentos da sua estadia em Luanda,
          da viagem de trabalho à escapadela junto ao mar.
        </p>
      </div>

      <HorizonDivider className="my-10" />

      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-2 xl:grid-cols-4">
        {rooms.map((room) => (
          <RoomCard key={room.id} room={room} onReserve={onReserve} />
        ))}
      </div>
    </section>
  )
}
