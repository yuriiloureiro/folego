import { NextResponse, type NextRequest } from "next/server";
import { lerJwt, safeNext, siteUrl, trocarCodigo } from "@/lib/customer/oauth";
import { COOKIES, base, gravarSessao } from "@/lib/customer/session";

function falhar(motivo: string) {
  console.error(`[conta/callback] ${motivo}`);
  const res = NextResponse.redirect(new URL("/?login=erro", siteUrl()));
  for (const nome of [COOKIES.state, COOKIES.nonce, COOKIES.next]) {
    res.cookies.set(nome, "", { ...base, maxAge: 0 });
  }
  return res;
}

export async function GET(req: NextRequest) {
  const sp = req.nextUrl.searchParams;
  if (sp.get("error"))
    return falhar(`Shopify devolveu erro: ${sp.get("error")}`);

  const code = sp.get("code");
  const state = sp.get("state");
  const estadoCookie = req.cookies.get(COOKIES.state)?.value;
  if (!code || !state || !estadoCookie || state !== estadoCookie) {
    return falhar("state inválido ou ausente");
  }

  try {
    const tokens = await trocarCodigo(code);

    // Confere o nonce: garante que o id_token pertence a ESTE pedido de login.
    const nonceCookie = req.cookies.get(COOKIES.nonce)?.value;
    if (!nonceCookie || lerJwt(tokens.idToken).nonce !== nonceCookie) {
      return falhar("nonce não confere");
    }

    const destino = safeNext(req.cookies.get(COOKIES.next)?.value);
    const res = NextResponse.redirect(new URL(destino, siteUrl()));
    gravarSessao(res, tokens);
    for (const nome of [COOKIES.state, COOKIES.nonce, COOKIES.next]) {
      res.cookies.set(nome, "", { ...base, maxAge: 0 });
    }
    return res;
  } catch (e) {
    return falhar(e instanceof Error ? e.message : "erro desconhecido");
  }
}
