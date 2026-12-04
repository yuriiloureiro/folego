import "server-only";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { COOKIES } from "./session";
import { CustomerAuthError } from "./api";

/**
 * Chame no INÍCIO de toda página ou ação da área do cliente.
 * Devolve o token ou redireciona: renovar (se há refresh token) ou entrar.
 * Não confie só no layout: ele não roda de novo a cada navegação.
 */
export async function requireAccessToken(next = "/conta"): Promise<string> {
  const jar = await cookies();
  const token = jar.get(COOKIES.access)?.value;
  if (token) return token;

  const destino = encodeURIComponent(next);
  redirect(
    jar.get(COOKIES.refresh)
      ? `/conta/atualizar?next=${destino}`
      : `/conta/entrar?next=${destino}`,
  );
}

/**
 * Para páginas: confere a sessão e executa a busca de dados.
 * Se a Shopify recusar o token (401), manda renovar e volta para a mesma página.
 * (Não use dentro de try/catch: o redirect do Next funciona lançando uma exceção.)
 */
export async function comSessao<T>(
  next: string,
  buscar: (accessToken: string) => Promise<T>,
): Promise<T> {
  const accessToken = await requireAccessToken(next);
  try {
    return await buscar(accessToken);
  } catch (e) {
    if (e instanceof CustomerAuthError) {
      redirect(`/conta/atualizar?next=${encodeURIComponent(next)}`);
    }
    throw e;
  }
}

/** Só para o cabeçalho decidir entre "Entrar" e "Minha conta". Não valida o token. */
export async function hasSession(): Promise<boolean> {
  const jar = await cookies();
  return Boolean(
    jar.get(COOKIES.access)?.value || jar.get(COOKIES.refresh)?.value,
  );
}
