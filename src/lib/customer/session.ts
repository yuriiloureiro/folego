import type { NextResponse } from "next/server";
import type { TokenSet } from "./oauth";

export const COOKIES = {
  access: "fc_at",
  refresh: "fc_rt",
  id: "fc_id",
  state: "fc_state",
  nonce: "fc_nonce",
  next: "fc_next",
} as const;

// httpOnly: o JavaScript do navegador não lê. lax: permite a volta da Shopify (navegação GET).
export const base = {
  httpOnly: true,
  secure: process.env.NODE_ENV === "production",
  sameSite: "lax" as const,
  path: "/",
};

const TRINTA_DIAS = 60 * 60 * 24 * 30; // a Shopify não documenta a validade do refresh token

export function gravarSessao(res: NextResponse, t: TokenSet) {
  // O cookie do access token expira um pouco antes do token (margem de 60 s).
  res.cookies.set(COOKIES.access, t.accessToken, {
    ...base,
    maxAge: Math.max(60, t.expiresIn - 60),
  });
  if (t.refreshToken)
    res.cookies.set(COOKIES.refresh, t.refreshToken, {
      ...base,
      maxAge: TRINTA_DIAS,
    });
  if (t.idToken)
    res.cookies.set(COOKIES.id, t.idToken, { ...base, maxAge: TRINTA_DIAS });
}

export function limparSessao(res: NextResponse) {
  for (const nome of Object.values(COOKIES))
    res.cookies.set(nome, "", { ...base, maxAge: 0 });
}
