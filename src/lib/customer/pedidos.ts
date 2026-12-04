// Rótulos em português para os status da Customer Account API.
// Valores conferidos na documentação; qualquer valor novo cai no texto original.

const PAGAMENTO: Record<string, string> = {
  AUTHORIZED: "Autorizado",
  EXPIRED: "Expirado",
  PAID: "Pago",
  PARTIALLY_PAID: "Parcialmente pago",
  PARTIALLY_REFUNDED: "Parcialmente reembolsado",
  PENDING: "Pendente",
  REFUNDED: "Reembolsado",
  VOIDED: "Cancelado",
};

const ENVIO: Record<string, string> = {
  FULFILLED: "Enviado",
  IN_PROGRESS: "Em preparação",
  ON_HOLD: "Em espera",
  OPEN: "Aguardando envio", // obsoleto: equivale a UNFULFILLED
  PARTIALLY_FULFILLED: "Enviado parcialmente",
  PENDING_FULFILLMENT: "Em preparação", // obsoleto: equivale a IN_PROGRESS
  RESTOCKED: "Aguardando envio", // obsoleto: equivale a UNFULFILLED
  SCHEDULED: "Agendado",
  UNFULFILLED: "Aguardando envio",
};

export const rotuloPagamento = (s: string | null) =>
  s ? (PAGAMENTO[s] ?? s) : "—";
export const rotuloEnvio = (s: string | null) => (s ? (ENVIO[s] ?? s) : "—");

/**
 * Valida o ID do pedido vindo da URL antes de usá-lo na consulta.
 * Aceita o formato da Shopify, com ou sem um sufixo "?key=..." (o formato
 * exato do sufixo não está na documentação, por isso a tolerância).
 */
export const idPedidoValido = (id: string) =>
  /^gid:\/\/shopify\/Order\/\d+(\?[A-Za-z0-9=&_-]+)?$/.test(id);
