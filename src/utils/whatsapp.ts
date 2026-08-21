import type { Room, GuestInfo, PaymentMethod } from '../types'
import { calculateNights, formatDate, formatKwanza } from './formatters'

/** Número de WhatsApp do hotel (formato internacional, sem espaços ou símbolos). */
export const HOTEL_WHATSAPP_NUMBER = '244923000000'

interface BuildWhatsAppMessageParams {
  guest: GuestInfo
  room: Room
  checkIn: string
  checkOut: string
  paymentMethod: PaymentMethod
}

/**
 * Monta a mensagem de reserva formatada para ser enviada via WhatsApp.
 */
export function buildWhatsAppMessage({
  guest,
  room,
  checkIn,
  checkOut,
  paymentMethod,
}: BuildWhatsAppMessageParams): string {
  const nights = calculateNights(checkIn, checkOut)
  const total = nights * room.pricePerNight
  const totalGuests = guest.adults + guest.children

  const lines = [
    'Novo pedido de reserva — Hotel Horizonte da Baía',
    '',
    `Hóspede: ${guest.fullName}`,
    `Telefone / WhatsApp: ${guest.phone}`,
    '',
    `Quarto: ${room.name} (${room.category})`,
    `Check-in: ${formatDate(checkIn)}`,
    `Check-out: ${formatDate(checkOut)}`,
    `Número de noites: ${nights}`,
    '',
    `Hóspedes: ${totalGuests} (${guest.adults} adulto${guest.adults !== 1 ? 's' : ''}${
      guest.children > 0 ? `, ${guest.children} criança${guest.children !== 1 ? 's' : ''}` : ''
    })`,
    `Forma de pagamento: ${paymentMethod}`,
    '',
    `Valor estimado total: ${formatKwanza(total)}`,
  ]

  return lines.join('\n')
}

/**
 * Gera o link dinâmico do WhatsApp com a mensagem já codificada.
 */
export function buildWhatsAppLink(message: string, phoneNumber: string = HOTEL_WHATSAPP_NUMBER): string {
  const encodedMessage = encodeURIComponent(message)
  return `https://wa.me/${phoneNumber}?text=${encodedMessage}`
}
