// Formata valores em moeda no padrão brasileiro (ex.: R$ 139,00)
export function formatPrice(amount: string | number, currency: string) {
  return new Intl.NumberFormat("pt-BR", {
    style: "currency",
    currency,
  }).format(Number(amount));
}
