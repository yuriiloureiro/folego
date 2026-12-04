import { NextResponse, type NextRequest } from "next/server";
import {
  endpoints,
  randomToken,
  redirectUri,
  safeNext,
} from "@/lib/customer/oauth";
import { COOKIES, base } from "@/lib/customer/session";

export async function GET(req: NextRequest) {
  const { auth, clientId } = endpoints();
  const state = randomToken(); // evita CSRF
  const nonce = randomToken(); // volta dentro do id_token

  const url = new URL(auth);
  url.searchParams.set("scope", "openid email customer-account-api:full");
  url.searchParams.set("client_id", clientId);
  url.searchParams.set("response_type", "code");
  url.searchParams.set("redirect_uri", redirectUri());
  url.searchParams.set("state", state);
  url.searchParams.set("nonce", nonce);

  const res = NextResponse.redirect(url);
  const curto = { ...base, maxAge: 60 * 10 }; // 10 minutos para concluir o login
  res.cookies.set(COOKIES.state, state, curto);
  res.cookies.set(COOKIES.nonce, nonce, curto);
  res.cookies.set(
    COOKIES.next,
    safeNext(req.nextUrl.searchParams.get("next")),
    curto,
  );
  return res;
}
