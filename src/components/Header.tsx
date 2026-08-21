import { useEffect, useState } from 'react'
import { Menu, X, CalendarCheck } from 'lucide-react'

const NAV_LINKS = [
  { label: 'Início', href: '#inicio' },
  { label: 'Quartos', href: '#quartos' },
  { label: 'Serviços', href: '#servicos' },
  { label: 'Sobre', href: '#sobre' },
  { label: 'Contacto', href: '#contacto' },
]

export default function Header() {
  const [isOpen, setIsOpen] = useState(false)
  const [isScrolled, setIsScrolled] = useState(false)

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 12)
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const handleNavClick = () => setIsOpen(false)

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-colors duration-300 ${
        isScrolled ? 'bg-navy-deep/95 shadow-lg shadow-black/20 backdrop-blur' : 'bg-transparent'
      }`}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 sm:px-8">
        <a href="#inicio" className="flex items-center gap-2">
          <span className="h-2 w-2 rounded-full bg-gold" />
          <span className="font-display text-lg tracking-wide text-ivory sm:text-xl">
            Horizonte da Baía
          </span>
        </a>

        <nav className="hidden items-center gap-8 md:flex">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="font-body text-sm text-ivory-muted transition-colors hover:text-gold"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <a
          href="#reservar"
          className="hidden items-center gap-2 rounded-full border border-gold/60 px-5 py-2 font-body text-sm font-medium text-gold transition-colors hover:bg-gold hover:text-navy-deep md:flex"
        >
          <CalendarCheck className="h-4 w-4" strokeWidth={1.75} />
          Reservar Agora
        </a>

        <button
          type="button"
          onClick={() => setIsOpen((prev) => !prev)}
          className="text-ivory md:hidden"
          aria-label={isOpen ? 'Fechar menu' : 'Abrir menu'}
          aria-expanded={isOpen}
        >
          {isOpen ? <X className="h-6 w-6" strokeWidth={1.75} /> : <Menu className="h-6 w-6" strokeWidth={1.75} />}
        </button>
      </div>

      {isOpen && (
        <nav className="flex flex-col gap-1 border-t border-navy-line bg-navy-deep px-5 pb-6 pt-2 md:hidden">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={handleNavClick}
              className="rounded-lg px-3 py-3 font-body text-sm text-ivory-muted transition-colors hover:bg-navy-card hover:text-gold"
            >
              {link.label}
            </a>
          ))}
          <a
            href="#reservar"
            onClick={handleNavClick}
            className="mt-2 flex items-center justify-center gap-2 rounded-full bg-gold px-5 py-3 font-body text-sm font-semibold text-navy-deep"
          >
            <CalendarCheck className="h-4 w-4" strokeWidth={1.75} />
            Reservar Agora
          </a>
        </nav>
      )}
    </header>
  )
}
