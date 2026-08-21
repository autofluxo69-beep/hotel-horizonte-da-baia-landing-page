export type RoomCategory = 'Standard' | 'Deluxe' | 'Suíte Executiva' | 'Suíte Presidencial'

export type Amenity =
  | 'wifi'
  | 'ar-condicionado'
  | 'pequeno-almoco'
  | 'vista-mar'
  | 'vista-cidade'
  | 'cofre'
  | 'tv'
  | 'casa-banho-privativa'
  | 'varanda'
  | 'servico-quarto'

export interface Room {
  id: string
  name: string
  category: RoomCategory
  description: string
  image: string
  pricePerNight: number
  maxGuests: number
  amenities: Amenity[]
}

export type PaymentMethod = 'TPA' | 'Transferência Bancária' | 'Numerário'

export interface GuestInfo {
  fullName: string
  phone: string
  adults: number
  children: number
}

export interface ReservationDetails {
  guest: GuestInfo
  roomId: string
  checkIn: string
  checkOut: string
  paymentMethod: PaymentMethod
}

export interface HotelAmenity {
  id: string
  label: string
  icon: string
}
