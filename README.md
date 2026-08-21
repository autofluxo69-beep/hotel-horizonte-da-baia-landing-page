# Hotel Horizonte da Baía — Landing Page

Landing page de demonstração para hotéis, construída como amostra de portfolio
para venda de serviços de desenvolvimento web a hotéis em Angola.

## Stack

- React 18 + TypeScript + Vite 5
- Tailwind CSS 3
- Lucide React (ícones)
- Framer Motion (dependência incluída, pronta a usar para animações adicionais)

## Como correr o projeto

```bash
npm install
npm run dev
```

Abra o endereço indicado no terminal (normalmente `http://localhost:5173`).

## Build de produção

```bash
npm run build
npm run preview
```

## Configurar o número de WhatsApp

O número usado para receber as reservas está definido em
`src/utils/whatsapp.ts`, na constante `HOTEL_WHATSAPP_NUMBER`. Substitua pelo
número real do hotel, no formato internacional e sem espaços ou símbolos
(ex.: `244923000000`).

## Estrutura do projeto

```
src/
├── assets/          # Imagens e ícones locais
├── components/      # Header, Hero, Rooms, RoomCard, ReservationForm,
│                     # Amenities, About, Contact, Footer, HorizonDivider
├── data/             # rooms.ts, amenities.ts
├── types/            # Interfaces TypeScript (Room, GuestInfo, etc.)
├── utils/            # formatters.ts, whatsapp.ts
├── App.tsx
└── main.tsx
```

## Personalização rápida

- **Quartos e preços:** editar `src/data/rooms.ts`.
- **Serviços do hotel:** editar `src/data/amenities.ts`.
- **Cores e tipografia:** editar `tailwind.config.js` (tokens `navy`, `gold`, `ivory`, `font-display`, `font-body`).
- **Endereço, horário e redes sociais:** editar `src/components/Contact.tsx`.
