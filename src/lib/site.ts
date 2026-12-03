// Endereço público do site. Em produção vem da variável de ambiente (Vercel);
// no seu computador cai no localhost.
export const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000"
).replace(/\/$/, "");

export const SITE_NAME = "Fôlego";
export const SITE_DESCRIPTION =
  "Roupas simples para correr, treinar e descansar no próprio ritmo. Projeto de portfólio do Studio Saimiri.";
