import { Suspense } from "react";
import type { Metadata } from "next";
import { requireAccessToken } from "@/lib/customer/auth";
import { VAZIO } from "@/lib/customer/enderecos";
import { EnderecoForm } from "../EnderecoForm";

export const metadata: Metadata = { title: "Novo endereço" };

async function Novo() {
  await requireAccessToken("/conta/enderecos/novo"); // exige sessão
  return <EnderecoForm modo="novo" inicial={VAZIO} />;
}

export default function NovoPage() {
  return (
    <div>
      <h1 className="font-display text-h1 leading-[0.9] tracking-tight">
        Novo <em className="font-serif font-normal">endereço</em>
      </h1>
      <Suspense fallback={null}>
        <Novo />
      </Suspense>
    </div>
  );
}
