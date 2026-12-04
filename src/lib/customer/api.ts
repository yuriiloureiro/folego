import "server-only";

type Resposta<T> = {
  data?: T;
  errors?: { message: string; extensions?: { code?: string } }[];
};

/** Token inválido ou expirado: a página deve mandar o cliente renovar/entrar de novo. */
export class CustomerAuthError extends Error {}

let urlCache: string | undefined;

// A Shopify manda descobrir o endereço da API em vez de fixá-lo no código.
async function graphqlUrl(): Promise<string> {
  if (urlCache) return urlCache;
  const domain = process.env.SHOPIFY_STORE_DOMAIN;
  if (!domain) throw new Error("SHOPIFY_STORE_DOMAIN ausente no .env.local");

  const res = await fetch(
    `https://${domain}/.well-known/customer-account-api`,
    {
      next: { revalidate: 86400 }, // o endereço quase nunca muda: guarda por 1 dia
    },
  );
  if (!res.ok)
    throw new Error(
      `Descoberta da Customer Account API falhou (${res.status})`,
    );

  const json = (await res.json()) as { graphql_api?: string };
  if (!json.graphql_api)
    throw new Error("Resposta da descoberta sem graphql_api");
  urlCache = json.graphql_api;
  return urlCache;
}

type Opcoes = {
  query: string;
  variables?: Record<string, unknown>;
  accessToken: string;
};

export async function customerFetch<T>({
  query,
  variables,
  accessToken,
}: Opcoes): Promise<T> {
  const res = await fetch(await graphqlUrl(), {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      // Os exemplos da Shopify enviam o token puro, sem "Bearer".
      Authorization: accessToken,
      "User-Agent": "folego-storefront",
    },
    body: JSON.stringify({ query, variables }),
    cache: "no-store", // dado pessoal: nunca fica em cache compartilhado
  });

  if (res.status === 401 || res.status === 403) {
    throw new CustomerAuthError(`Customer Account API respondeu ${res.status}`);
  }
  if (!res.ok) throw new Error(`Customer Account API respondeu ${res.status}`);

  const json = (await res.json()) as Resposta<T>;
  if (json.errors?.length) {
    throw new Error(json.errors.map((e) => e.message).join("; "));
  }
  if (!json.data) throw new Error("Resposta da Customer Account API sem dados");
  return json.data;
}
