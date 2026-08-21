export default function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="border-t border-navy-line bg-navy-deep px-5 py-8 sm:px-8">
      <div className="mx-auto flex max-w-7xl flex-col items-center gap-3 text-center">
        <div className="flex items-center gap-2">
          <span className="h-1.5 w-1.5 rounded-full bg-gold" />
          <span className="font-display text-base text-ivory">Horizonte da Baía</span>
        </div>
        <p className="font-body text-xs text-ivory-muted">
          © {year} Hotel Horizonte da Baía. Todos os direitos reservados.
        </p>
        <p className="font-body text-xs text-ivory-muted/70">
          Desenvolvido por{' '}
          <a
            href="#"
            className="text-gold transition-colors hover:text-gold-light"
          >
            Sua Marca Web
          </a>
        </p>
      </div>
    </footer>
  )
}
