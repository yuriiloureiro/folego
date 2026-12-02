import "server-only";

type ShopifyResponse<T> = {
  data?: T;
  errors?: { message: string }[];
};

// Lê as variáveis do .env.local. Falha cedo, com mensagem clara, se faltar alguma.
function getConfig() {
  const domain = process.env.SHOPIFY_STORE_DOMAIN;
  const version = process.env.SHOPIFY_API_VERSION;
  const token = process.env.SHOPIFY_STOREFRONT_PRIVATE_TOKEN;

  if (!domain || !version || !token) {
    throw new Error("Variáveis da Shopify ausentes no .env.local");
  }
  return { domain, version, token };
}

type FetchOptions = {
  query: string;
  variables?: Record<string, unknown>;
  /** Segundos que o Next guarda a resposta antes de buscar de novo */
  revalidate?: number;
  /** true = nunca guardar a resposta (usado no carrinho) */
  noStore?: boolean;
};

export async function shopifyFetch<T>({
  query,
  variables,
  revalidate = 300,
  noStore = false,
}: FetchOptions): Promise<T> {
  const { domain, version, token } = getConfig();

  const res = await fetch(`https://${domain}/api/${version}/graphql.json`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      // Cabeçalho do token privado (nunca vai para o navegador)
      "Shopify-Storefront-Private-Token": token,
    },
    body: JSON.stringify({ query, variables }),
    ...(noStore ? { cache: "no-store" as const } : { next: { revalidate } }),
  });

  if (!res.ok) {
    throw new Error(`Shopify respondeu com status ${res.status}`);
  }

  const json = (await res.json()) as ShopifyResponse<T>;

  if (json.errors?.length) {
    throw new Error(json.errors.map((e) => e.message).join("; "));
  }
  if (!json.data) {
    throw new Error("Resposta da Shopify sem dados");
  }
  return json.data;
}
