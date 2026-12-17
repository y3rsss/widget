export const formatPrice = (n: number) =>
  new Intl.NumberFormat('ru-KZ').format(n) + ' ₸'
