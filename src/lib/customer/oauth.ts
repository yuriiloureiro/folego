import { randomBytes } from "node:crypto";

// Lê as variáveis só quando precisa (evita erro no build se alguma faltar).
function env(nome: string): string {
  const valor = process.env[nome];
  if (!valor) throw new Error(`Variável de ambiente ausente: ${nome}`);
  return valor;
}

export function siteUrl(): string {
  return env("NEXT_PUBLIC_SITE_URL").replace(/\/$/, "");
}

/** Precisa ser IDÊNTICA à URI de callback cadastrada na Shopify. */
export function redirectUri(): string {
  return `${siteUrl()}/conta/callback`;
}

export const endpoints = () => ({
  auth: env("SHOPIFY_CUSTOMER_AUTH_URL"),
  token: env("SHOPIFY_CUSTOMER_TOKEN_URL"),
  logout: env("SHOPIFY_CUSTOMER_LOGOUT_URL"),
  clientId: env("SHOPIFY_CUSTOMER_CLIENT_ID"),
});

export const randomToken = () => randomBytes(24).toString("base64url");

/** Aceita só caminhos internos ("/conta"), nunca endereços externos. */
export function safeNext(
  valor: string | null | undefined,
  padrao = "/conta",
): string {
  if (!valor) return padrao;
  if (
    !valor.startsWith("/") ||
    valor.startsWith("//") ||
    valor.startsWith("/\\")
  )
    return padrao;
  return valor;
}

export type TokenSet = {
  accessToken: string;
  refreshToken?: string;
  idToken?: string;
  expiresIn: number; // segundos
};

type TokenResponse = {
  access_token?: string;
  refresh_token?: string;
  id_token?: string;
  expires_in?: number;
  error?: string;
};

// Cliente "Confidential": o segredo vai no cabeçalho Basic, só no servidor.
async function pedirToken(corpo: Record<string, string>): Promise<TokenSet> {
  const { token, clientId } = endpoints();
  const basic = Buffer.from(
    `${clientId}:${env("SHOPIFY_CUSTOMER_CLIENT_SECRET")}`,
  ).toString("base64");

  const res = await fetch(token, {
    method: "POST",
    headers: {
      "content-type": "application/x-www-form-urlencoded",
      authorization: `Basic ${basic}`,
      // A documentação avisa que alguns pedidos podem exigir um user-agent.
      "user-agent": "folego-storefront",
    },
    body: new URLSearchParams({ client_id: clientId, ...corpo }),
    cache: "no-store",
  });

  const dados = (await res.json().catch(() => ({}))) as TokenResponse;
  if (!res.ok || !dados.access_token) {
    // Loga só o status e o código de erro, nunca tokens nem segredos.
    throw new Error(`Token endpoint ${res.status} ${dados.error ?? ""}`.trim());
  }
  return {
    accessToken: dados.access_token,
    refreshToken: dados.refresh_token,
    idToken: dados.id_token,
    expiresIn: dados.expires_in ?? 3600,
  };
}

export const trocarCodigo = (code: string) =>
  pedirToken({
    grant_type: "authorization_code",
    redirect_uri: redirectUri(),
    code,
  });

export const renovar = (refreshToken: string) =>
  pedirToken({ grant_type: "refresh_token", refresh_token: refreshToken });

/** Lê o conteúdo do id_token (JWT). Vem direto do endpoint de token, por TLS. */
export function lerJwt(jwt: string | undefined): Record<string, unknown> {
  if (!jwt) return {};
  try {
    return JSON.parse(
      Buffer.from(jwt.split(".")[1], "base64url").toString("utf8"),
    );
  } catch {
    return {};
  }
}
