import { useState } from 'react'
import type { Room } from './types'
import { rooms } from './data/rooms'
import Header from './components/Header'
import Hero from './components/Hero'
import Rooms from './components/Rooms'
import ReservationForm from './components/ReservationForm'
import Amenities from './components/Amenities'
import About from './components/About'
import Contact from './components/Contact'
import Footer from './components/Footer'

export default function App() {
  const [selectedRoomId, setSelectedRoomId] = useState<string>(rooms[0].id)

  const handleReserve = (room: Room) => {
    setSelectedRoomId(room.id)
    const target = document.getElementById('reservar')
    target?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <div className="min-h-screen bg-navy">
      <Header />
      <main>
        <Hero />
        <Rooms onReserve={handleReserve} />
        <About />
        <ReservationForm selectedRoomId={selectedRoomId} onSelectRoom={setSelectedRoomId} />
        <Amenities />
        <Contact />
      </main>
      <Footer />
    </div>
  )
}
