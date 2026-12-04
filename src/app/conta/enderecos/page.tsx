import { Suspense } from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { customerFetch } from "@/lib/customer/api";
import { comSessao } from "@/lib/customer/auth";
import { ContaEsqueleto } from "../ContaEsqueleto";
import { excluirEndereco, tornarPadrao } from "./actions";

export const metadata: Metadata = { title: "Endereços" };

const QUERY = /* GraphQL */ `
  query ContaEnderecos {
    customer {
      defaultAddress {
        id
      }
      addresses(first: 20) {
        nodes {
          id
          formatted(withName: true)
          phoneNumber
        }
      }
    }
  }
`;

type Resposta = {
  customer: {
    defaultAddress: { id: string } | null;
    addresses: {
      nodes: { id: string; formatted: string[]; phoneNumber: string | null }[];
    };
  };
};

const AVISOS: Record<string, string> = {
  salvo: "Endereço salvo.",
  excluido: "Endereço excluído.",
  padrao: "Endereço padrão atualizado.",
  erro: "Não foi possível concluir a ação. Tente novamente.",
};

const acao =
  "inline-flex min-h-11 items-center font-mono text-label uppercase tracking-widest underline underline-offset-4";

async function Lista({
  searchParams,
}: {
  searchParams: Promise<{ aviso?: string }>;
}) {
  const { aviso } = await searchParams;
  const { customer } = await comSessao("/conta/enderecos", (accessToken) =>
    customerFetch<Resposta>({ query: QUERY, accessToken }),
  );
  const enderecos = customer.addresses.nodes;
  const padraoId = customer.defaultAddress?.id;

  return (
    <>
      {aviso && AVISOS[aviso] ? (
        <p
          role={aviso === "erro" ? "alert" : "status"}
          className="mt-8 border border-ink/15 bg-ink/[0.04] px-4 py-3 text-body"
        >
          {AVISOS[aviso]}
        </p>
      ) : null}

      {enderecos.length === 0 ? (
        <p className="mt-10 text-body text-ink/80">
          Nenhum endereço cadastrado.
        </p>
      ) : (
        <ul className="mt-10 grid gap-6 md:grid-cols-2">
          {enderecos.map((a) => {
            const ehPadrao = a.id === padraoId;
            return (
              <li key={a.id} className="border border-ink/15 p-6">
                {ehPadrao ? (
                  <p className="font-mono text-label uppercase tracking-widest text-muted">
                    ( Padrão )
                  </p>
                ) : null}
                <address className="mt-3 text-body not-italic text-ink/80">
                  {a.formatted.map((linha, i) => (
                    <span key={`${a.id}-${i}`} className="block">
                      {linha}
                    </span>
                  ))}
                  {a.phoneNumber ? (
                    <span className="block">{a.phoneNumber}</span>
                  ) : null}
                </address>

                <div className="mt-4 flex flex-wrap items-center gap-x-6">
                  <Link
                    href={`/conta/enderecos/editar?id=${encodeURIComponent(a.id)}`}
                    prefetch={false}
                    className={acao}
                  >
                    Editar
                  </Link>

                  {!ehPadrao ? (
                    <form action={tornarPadrao}>
                      <input type="hidden" name="id" value={a.id} />
                      <button type="submit" className={acao}>
                        Tornar padrão
                      </button>
                    </form>
                  ) : null}

                  {/* Confirmação sem JavaScript: o <details> abre o botão final */}
                  <details>
                    <summary
                      className={`${acao} cursor-pointer list-none [&::-webkit-details-marker]:hidden`}
                    >
                      Excluir
                    </summary>
                    <form action={excluirEndereco} className="mt-2">
                      <input type="hidden" name="id" value={a.id} />
                      <p className="text-body text-ink/80">
                        Excluir este endereço?
                      </p>
                      <button type="submit" className={acao}>
                        Confirmar exclusão
                      </button>
                    </form>
                  </details>
                </div>
              </li>
            );
          })}
        </ul>
      )}
    </>
  );
}

export default function EnderecosPage({
  searchParams,
}: {
  searchParams: Promise<{ aviso?: string }>;
}) {
  return (
    <div>
      <h1 className="font-display text-h1 leading-[0.9] tracking-tight">
        <em className="font-serif font-normal">Endereços</em>
      </h1>
      <Link
        href="/conta/enderecos/novo"
        prefetch={false}
        className="mt-8 inline-flex min-h-12 items-center rounded-full bg-ink px-6 font-mono text-label uppercase tracking-widest text-bone hover:bg-ink/90"
      >
        Adicionar endereço
      </Link>
      <Suspense fallback={<ContaEsqueleto />}>
        <Lista searchParams={searchParams} />
      </Suspense>
    </div>
  );
}
