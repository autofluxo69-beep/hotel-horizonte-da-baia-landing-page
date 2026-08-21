/**
 * Formata um valor numérico em Kwanzas angolanos.
 * Ex: 45000 -> "45.000 Kz"
 */
export function formatKwanza(value: number): string {
  const formatted = new Intl.NumberFormat('pt-AO', {
    maximumFractionDigits: 0,
  }).format(value)
  return `${formatted} Kz`
}

/**
 * Calcula o número de noites entre duas datas no formato ISO (yyyy-mm-dd).
 * Retorna 0 se as datas forem inválidas ou o check-out não for posterior ao check-in.
 */
export function calculateNights(checkIn: string, checkOut: string): number {
  if (!checkIn || !checkOut) return 0

  const start = new Date(checkIn)
  const end = new Date(checkOut)

  if (Number.isNaN(start.getTime()) || Number.isNaN(end.getTime())) return 0

  const diffMs = end.getTime() - start.getTime()
  const nights = Math.round(diffMs / (1000 * 60 * 60 * 24))

  return nights > 0 ? nights : 0
}

/**
 * Formata uma data ISO (yyyy-mm-dd) para o formato pt-AO (dd/mm/yyyy).
 */
export function formatDate(isoDate: string): string {
  if (!isoDate) return ''
  const date = new Date(isoDate)
  if (Number.isNaN(date.getTime())) return ''
  return new Intl.DateTimeFormat('pt-AO', {
    day: '2-digit',
    month: '2-digit',
    year: 'numeric',
  }).format(date)
}
