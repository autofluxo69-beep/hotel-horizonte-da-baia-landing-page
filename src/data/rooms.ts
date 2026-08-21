import type { Room } from '../types'

export const rooms: Room[] = [
  {
    id: 'standard-marginal',
    name: 'Quarto Standard Marginal',
    category: 'Standard',
    description:
      'Espaço confortável e funcional, pensado para estadias curtas ou viagens de negócios, com vista parcial para a cidade.',
    image:
      'https://images.unsplash.com/photo-1590490360182-c33d57733427?w=1200&q=80&auto=format&fit=crop',
    pricePerNight: 32000,
    maxGuests: 2,
    amenities: ['wifi', 'ar-condicionado', 'tv', 'casa-banho-privativa'],
  },
  {
    id: 'deluxe-baia',
    name: 'Quarto Deluxe Baía',
    category: 'Deluxe',
    description:
      'Ambiente amplo com decoração refinada, cama king-size e pequeno-almoço incluído, ideal para casais.',
    image:
      'https://images.unsplash.com/photo-1611892440504-42a792e24d32?w=1200&q=80&auto=format&fit=crop',
    pricePerNight: 58000,
    maxGuests: 2,
    amenities: ['wifi', 'ar-condicionado', 'pequeno-almoco', 'vista-cidade', 'tv', 'cofre'],
  },
  {
    id: 'suite-executiva-atlantico',
    name: 'Suíte Executiva Atlântico',
    category: 'Suíte Executiva',
    description:
      'Suíte espaçosa com sala de estar separada, varanda privativa e vista deslumbrante sobre o Atlântico.',
    image:
      'https://images.unsplash.com/photo-1618773928121-c32242e63f39?w=1200&q=80&auto=format&fit=crop',
    pricePerNight: 95000,
    maxGuests: 3,
    amenities: ['wifi', 'ar-condicionado', 'pequeno-almoco', 'vista-mar', 'varanda', 'cofre', 'servico-quarto'],
  },
  {
    id: 'suite-presidencial-horizonte',
    name: 'Suíte Presidencial Horizonte',
    category: 'Suíte Presidencial',
    description:
      'O topo da hospedagem: suíte de luxo com terraço panorâmico, sala privativa e serviço de mordomo dedicado.',
    image:
      'https://images.unsplash.com/photo-1566073771259-6a8506099945?w=1200&q=80&auto=format&fit=crop',
    pricePerNight: 180000,
    maxGuests: 4,
    amenities: ['wifi', 'ar-condicionado', 'pequeno-almoco', 'vista-mar', 'varanda', 'cofre', 'servico-quarto', 'tv'],
  },
]
