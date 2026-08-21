import { useMemo, useState, type FormEvent } from 'react'
import {
  User,
  Phone,
  CalendarDays,
  Users,
  Wallet,
  Send,
  BedDouble,
  Minus,
  Plus,
  CircleCheck,
} from 'lucide-react'
import { rooms } from '../data/rooms'
import type { GuestInfo, PaymentMethod } from '../types'
import { calculateNights, formatKwanza } from '../utils/formatters'
import { buildWhatsAppLink, buildWhatsAppMessage } from '../utils/whatsapp'
import HorizonDivider from './HorizonDivider'

const PAYMENT_METHODS: PaymentMethod[] = ['TPA', 'Transferência Bancária', 'Numerário']

interface ReservationFormProps {
  selectedRoomId: string
  onSelectRoom: (roomId: string) => void
}

export default function ReservationForm({ selectedRoomId, onSelectRoom }: ReservationFormProps) {
  const [guest, setGuest] = useState<GuestInfo>({ fullName: '', phone: '', adults: 2, children: 0 })
  const [checkIn, setCheckIn] = useState('')
  const [checkOut, setCheckOut] = useState('')
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>('TPA')
  const [submitted, setSubmitted] = useState(false)

  const selectedRoom = rooms.find((room) => room.id === selectedRoomId) ?? rooms[0]
  const nights = useMemo(() => calculateNights(checkIn, checkOut), [checkIn, checkOut])
  const total = nights * selectedRoom.pricePerNight

  const isValid =
    guest.fullName.trim().length > 1 &&
    guest.phone.trim().length >= 9 &&
    nights > 0 &&
    guest.adults >= 1

  const handleGuestCount = (field: 'adults' | 'children', delta: number) => {
    setGuest((prev) => {
      const nextValue = prev[field] + delta
      const min = field === 'adults' ? 1 : 0
      return { ...prev, [field]: Math.max(min, nextValue) }
    })
  }

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault()
    if (!isValid) return

    const message = buildWhatsAppMessage({
      guest,
      room: selectedRoom,
      checkIn,
      checkOut,
      paymentMethod,
    })
    const link = buildWhatsAppLink(message)

    setSubmitted(true)
    window.open(link, '_blank', 'noopener,noreferrer')
  }

  return (
    <section id="reservar" className="bg-navy-deep py-20 sm:py-28">
      <div className="mx-auto max-w-4xl px-5 sm:px-8">
        <div className="text-center">
          <span className="font-body text-xs uppercase tracking-[0.2em] text-gold">Reserva rápida</span>
          <h2 className="mt-3 font-display text-3xl text-ivory sm:text-4xl">Confirme a sua estadia</h2>
          <p className="mt-4 font-body text-sm leading-relaxed text-ivory-muted sm:text-base">
            Preencha os seus dados e conclua o pedido diretamente pelo WhatsApp com a nossa receção.
          </p>
        </div>

        <HorizonDivider className="my-10" />

        <form
          onSubmit={handleSubmit}
          className="rounded-3xl border border-navy-line bg-navy-card p-6 sm:p-10"
        >
          <div className="grid gap-6 sm:grid-cols-2">
            <label className="flex min-w-0 flex-col gap-2 sm:col-span-2">
              <span className="flex items-center gap-2 font-body text-xs uppercase tracking-wide text-ivory-muted">
                <BedDouble className="h-4 w-4 text-gold" strokeWidth={1.75} />
                Quarto selecionado
              </span>
              <select
                value={selectedRoomId}
                onChange={(event) => onSelectRoom(event.target.value)}
                className="w-full min-w-0 truncate rounded-xl border border-navy-line bg-navy px-4 py-3 font-body text-sm text-ivory outline-none transition-colors focus:border-gold"
              >
                {rooms.map((room) => (
                  <option key={room.id} value={room.id}>
                    {room.name} — {formatKwanza(room.pricePerNight)}/noite
                  </option>
                ))}
              </select>
            </label>

            <label className="flex min-w-0 flex-col gap-2">
              <span className="flex items-center gap-2 font-body text-xs uppercase tracking-wide text-ivory-muted">
                <User className="h-4 w-4 text-gold" strokeWidth={1.75} />
                Nome do hóspede
              </span>
              <input
                type="text"
                required
                value={guest.fullName}
                onChange={(event) => setGuest((prev) => ({ ...prev, fullName: event.target.value }))}
                placeholder="Nome completo"
                className="w-full min-w-0 rounded-xl border border-navy-line bg-navy px-4 py-3 font-body text-sm text-ivory placeholder:text-ivory-muted/60 outline-none transition-colors focus:border-gold"
              />
            </label>

            <label className="flex min-w-0 flex-col gap-2">
              <span className="flex items-center gap-2 font-body text-xs uppercase tracking-wide text-ivory-muted">
                <Phone className="h-4 w-4 text-gold" strokeWidth={1.75} />
                Telefone / WhatsApp
              </span>
              <input
                type="tel"
                required
                value={guest.phone}
                onChange={(event) => setGuest((prev) => ({ ...prev, phone: event.target.value }))}
                placeholder="+244 9XX XXX XXX"
                className="w-full min-w-0 rounded-xl border border-navy-line bg-navy px-4 py-3 font-body text-sm text-ivory placeholder:text-ivory-muted/60 outline-none transition-colors focus:border-gold"
              />
            </label>

            <label className="flex min-w-0 flex-col gap-2">
              <span className="flex items-center gap-2 font-body text-xs uppercase tracking-wide text-ivory-muted">
                <CalendarDays className="h-4 w-4 text-gold" strokeWidth={1.75} />
                Check-in
              </span>
              <input
                type="date"
                required
                value={checkIn}
                onChange={(event) => setCheckIn(event.target.value)}
                className="w-full min-w-0 rounded-xl border border-navy-line bg-navy px-4 py-3 font-body text-sm text-ivory outline-none transition-colors focus:border-gold [color-scheme:dark]"
              />
            </label>

            <label className="flex min-w-0 flex-col gap-2">
              <span className="flex items-center gap-2 font-body text-xs uppercase tracking-wide text-ivory-muted">
                <CalendarDays className="h-4 w-4 text-gold" strokeWidth={1.75} />
                Check-out
              </span>
              <input
                type="date"
                required
                value={checkOut}
                onChange={(event) => setCheckOut(event.target.value)}
                className="w-full min-w-0 rounded-xl border border-navy-line bg-navy px-4 py-3 font-body text-sm text-ivory outline-none transition-colors focus:border-gold [color-scheme:dark]"
              />
            </label>

            <div className="flex min-w-0 flex-col gap-2">
              <span className="flex items-center gap-2 font-body text-xs uppercase tracking-wide text-ivory-muted">
                <Users className="h-4 w-4 text-gold" strokeWidth={1.75} />
                Adultos
              </span>
              <div className="flex items-center justify-between rounded-xl border border-navy-line bg-navy px-4 py-2.5">
                <button
                  type="button"
                  onClick={() => handleGuestCount('adults', -1)}
                  className="rounded-full p-1.5 text-ivory-muted transition-colors hover:bg-navy-card hover:text-gold"
                  aria-label="Diminuir número de adultos"
                >
                  <Minus className="h-4 w-4" strokeWidth={1.75} />
                </button>
                <span className="font-body text-sm text-ivory">{guest.adults}</span>
                <button
                  type="button"
                  onClick={() => handleGuestCount('adults', 1)}
                  className="rounded-full p-1.5 text-ivory-muted transition-colors hover:bg-navy-card hover:text-gold"
                  aria-label="Aumentar número de adultos"
                >
                  <Plus className="h-4 w-4" strokeWidth={1.75} />
                </button>
              </div>
            </div>

            <div className="flex min-w-0 flex-col gap-2">
              <span className="flex items-center gap-2 font-body text-xs uppercase tracking-wide text-ivory-muted">
                <Users className="h-4 w-4 text-gold" strokeWidth={1.75} />
                Crianças
              </span>
              <div className="flex items-center justify-between rounded-xl border border-navy-line bg-navy px-4 py-2.5">
                <button
                  type="button"
                  onClick={() => handleGuestCount('children', -1)}
                  className="rounded-full p-1.5 text-ivory-muted transition-colors hover:bg-navy-card hover:text-gold"
                  aria-label="Diminuir número de crianças"
                >
                  <Minus className="h-4 w-4" strokeWidth={1.75} />
                </button>
                <span className="font-body text-sm text-ivory">{guest.children}</span>
                <button
                  type="button"
                  onClick={() => handleGuestCount('children', 1)}
                  className="rounded-full p-1.5 text-ivory-muted transition-colors hover:bg-navy-card hover:text-gold"
                  aria-label="Aumentar número de crianças"
                >
                  <Plus className="h-4 w-4" strokeWidth={1.75} />
                </button>
              </div>
            </div>

            <label className="flex min-w-0 flex-col gap-2 sm:col-span-2">
              <span className="flex items-center gap-2 font-body text-xs uppercase tracking-wide text-ivory-muted">
                <Wallet className="h-4 w-4 text-gold" strokeWidth={1.75} />
                Forma de pagamento
              </span>
              <div className="grid grid-cols-3 gap-2">
                {PAYMENT_METHODS.map((method) => (
                  <button
                    key={method}
                    type="button"
                    onClick={() => setPaymentMethod(method)}
                    className={`min-w-0 break-words rounded-xl border px-2 py-2.5 font-body text-[11px] leading-tight transition-colors sm:px-3 sm:text-sm ${
                      paymentMethod === method
                        ? 'border-gold bg-gold text-navy-deep font-semibold'
                        : 'border-navy-line text-ivory-muted hover:border-gold/50'
                    }`}
                  >
                    {method}
                  </button>
                ))}
              </div>
            </label>
          </div>

          <div className="mt-8 flex flex-col gap-4 rounded-2xl border border-navy-line bg-navy p-5 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <p className="font-body text-xs uppercase tracking-wide text-ivory-muted">
                {nights > 0 ? `${nights} noite${nights !== 1 ? 's' : ''} · ${selectedRoom.name}` : 'Selecione as datas'}
              </p>
              <p className="font-mono text-2xl text-gold">{formatKwanza(total)}</p>
            </div>
            <button
              type="submit"
              disabled={!isValid}
              className="flex items-center justify-center gap-2 rounded-full bg-gold px-7 py-3.5 font-body text-sm font-semibold text-navy-deep transition-transform enabled:hover:scale-[1.02] disabled:cursor-not-allowed disabled:opacity-40"
            >
              <Send className="h-4 w-4" strokeWidth={1.75} />
              Enviar Reserva via WhatsApp
            </button>
          </div>

          {submitted && (
            <div className="mt-5 flex items-center gap-2 rounded-xl border border-gold/40 bg-gold/10 px-4 py-3 font-body text-sm text-gold">
              <CircleCheck className="h-4 w-4 shrink-0" strokeWidth={1.75} />
              Pedido preparado. Continue a conversa na janela do WhatsApp para confirmar a sua reserva.
            </div>
          )}
        </form>
      </div>
    </section>
  )
}
