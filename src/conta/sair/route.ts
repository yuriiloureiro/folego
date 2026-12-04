import { NextResponse, type NextRequest } from "next/server";
import { endpoints, siteUrl } from "@/lib/customer/oauth";
import { COOKIES, limparSessao } from "@/lib/customer/session";

export async function GET(req: NextRequest) {
  const idToken = req.cookies.get(COOKIES.id)?.value;

  // Sem id_token a Shopify não encerra a sessão dela; então só voltamos ao site.
  let destino = new URL("/", siteUrl());
  if (idToken) {
    destino = new URL(endpoints().logout);
    destino.searchParams.set("id_token_hint", idToken);
    // Precisa ser igual à "URI de logout" cadastrada na Shopify (sem barra no fim).
    destino.searchParams.set("post_logout_redirect_uri", siteUrl());
  }

  const res = NextResponse.redirect(destino);
  limparSessao(res);
  return res;
}
