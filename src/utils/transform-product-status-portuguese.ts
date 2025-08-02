export function transformProductStatusInPortuguese(
  status: 'available' | 'sold' | 'cancelled' | string
) {
  switch (status) {
    case 'available':
      return 'Anunciado'
    case 'sold':
      return 'Vendido'
    case 'cancelled':
      return 'Desativado'
    default:
      return 'Desconhecido'
  }
}
