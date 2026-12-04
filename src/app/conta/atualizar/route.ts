import { NextResponse, type NextRequest } from "next/server";
import { renovar, safeNext, siteUrl } from "@/lib/customer/oauth";
import { COOKIES, gravarSessao, limparSessao } from "@/lib/customer/session";

// Páginas não podem gravar cookies; por isso a renovação passa por esta rota.
export async function GET(req: NextRequest) {
  const destino = safeNext(req.nextUrl.searchParams.get("next"));
  const refresh = req.cookies.get(COOKIES.refresh)?.value;

  if (refresh) {
    try {
      const tokens = await renovar(refresh);
      // Se a Shopify não mandar refresh novo, mantém o atual.
      const res = NextResponse.redirect(new URL(destino, siteUrl()));
      gravarSessao(res, {
        ...tokens,
        refreshToken: tokens.refreshToken ?? refresh,
      });
      return res;
    } catch (e) {
      console.error("[conta/atualizar]", e instanceof Error ? e.message : e);
    }
  }
  const res = NextResponse.redirect(
    new URL(`/conta/entrar?next=${encodeURIComponent(destino)}`, siteUrl()),
  );
  limparSessao(res);
  return res;
}
