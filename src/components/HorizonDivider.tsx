interface HorizonDividerProps {
  className?: string
}

/**
 * Elemento de assinatura do design: uma fina linha dourada que "desenha-se"
 * ao entrar em vista, evocando o horizonte onde o Atlântico encontra o céu
 * na Marginal de Luanda. Usada como separador entre secções.
 */
export default function HorizonDivider({ className = '' }: HorizonDividerProps) {
  return (
    <div className={`flex items-center justify-center py-2 ${className}`} aria-hidden="true">
      <div className="relative h-px w-24 max-w-[40%] overflow-hidden sm:w-40">
        <div className="h-px w-full animate-draw-line bg-gradient-to-r from-transparent via-gold to-transparent" />
      </div>
      <div className="mx-3 h-1.5 w-1.5 shrink-0 rounded-full bg-gold" />
      <div className="relative h-px w-24 max-w-[40%] overflow-hidden sm:w-40">
        <div className="h-px w-full animate-draw-line bg-gradient-to-r from-transparent via-gold to-transparent" />
      </div>
    </div>
  )
}
