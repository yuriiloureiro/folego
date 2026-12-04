// Formatação em português do Brasil para a área do cliente.

export function moeda(valor: string | number, codigo = "BRL"): string {
  return new Intl.NumberFormat("pt-BR", {
    style: "currency",
    currency: codigo,
  }).format(Number(valor));
}

export function dataLonga(iso: string): string {
  return new Intl.DateTimeFormat("pt-BR", {
    dateStyle: "long",
    timeZone: "America/Sao_Paulo",
  }).format(new Date(iso));
}
