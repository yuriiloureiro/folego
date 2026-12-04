import { Suspense } from "react";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import type { Metadata } from "next";
import { lerJwt } from "@/lib/customer/oauth";

export const metadata: Metadata = {
  title: "Minha conta",
  robots: { index: false, follow: false }, // área privada: fora do Google
};

async function Conteudo() {
  const jar = await cookies(); // dado dinâmico: precisa ficar dentro do Suspense
  if (!jar.get("fc_at")) {
    redirect(
      jar.get("fc_rt")
        ? "/conta/atualizar?next=/conta"
        : "/conta/entrar?next=/conta",
    );
  }
  const email = lerJwt(jar.get("fc_id")?.value).email as string | undefined;

  return (
    <div className="mx-auto max-w-3xl px-5 py-24 md:px-10">
      <h1 className="font-display text-4xl tracking-tight">Você está logado</h1>
      {email ? <p className="mt-4">{email}</p> : null}
      {/* <a> comum, sem prefetch, para não sair da conta sem querer */}
      <a
        href="/conta/sair"
        className="mt-8 inline-block underline underline-offset-4"
      >
        Sair
      </a>
    </div>
  );
}

export default function ContaPage() {
  return (
    <Suspense fallback={null}>
      <Conteudo />
    </Suspense>
  );
}
