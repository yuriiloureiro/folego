import { Suspense } from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { customerFetch } from "@/lib/customer/api";
import { comSessao } from "@/lib/customer/auth";
import { dataLonga, moeda } from "@/lib/customer/format";
import { ContaEsqueleto } from "./ContaEsqueleto";

export const metadata: Metadata = { title: "Minha conta" };

const QUERY = /* GraphQL */ `
  query ContaResumo {
    customer {
      firstName
      lastName
      displayName
      emailAddress {
        emailAddress
      }
      defaultAddress {
        formatted(withName: true)
      }
      orders(first: 1, reverse: true) {
        nodes {
          id
          name
          processedAt
          totalPrice {
            amount
            currencyCode
          }
        }
      }
    }
  }
`;

type Resposta = {
  customer: {
    firstName: string | null;
    lastName: string | null;
    displayName: string;
    emailAddress: { emailAddress: string } | null;
    defaultAddress: { formatted: string[] } | null;
    orders: {
      nodes: {
        id: string;
        name: string;
        processedAt: string;
        totalPrice: { amount: string; currencyCode: string };
      }[];
    };
  };
};

const rotulo = "font-mono text-label uppercase tracking-widest text-muted";
const bloco = "border-t border-ink/15 pt-6";

async function Resumo() {
  const { customer: c } = await comSessao("/conta", (accessToken) =>
    customerFetch<Resposta>({ query: QUERY, accessToken }),
  );
  const nome = c.firstName?.trim();
  const ultimo = c.orders.nodes[0];

  return (
    <div>
      <h1 className="font-display text-h1 leading-[0.9] tracking-tight">
        Olá{nome ? "," : ""}{" "}
        {nome ? <em className="font-serif font-normal">{nome}</em> : null}
      </h1>

      <div className="mt-12 grid gap-10 md:grid-cols-3 md:gap-8">
        <section aria-labelledby="r-dados" className={bloco}>
          <h2 id="r-dados" className={rotulo}>
            Dados
          </h2>
          <p className="mt-4 text-body">{c.displayName}</p>
          <p className="text-body text-ink/80">
            {c.emailAddress?.emailAddress}
          </p>
          <Link
            href="/conta/dados"
            prefetch={false}
            className="mt-4 inline-flex min-h-11 items-center font-mono text-label uppercase tracking-widest underline underline-offset-4"
          >
            Editar
          </Link>
        </section>

        <section aria-labelledby="r-endereco" className={bloco}>
          <h2 id="r-endereco" className={rotulo}>
            Endereço padrão
          </h2>
          {c.defaultAddress ? (
            <address className="mt-4 text-body not-italic text-ink/80">
              {c.defaultAddress.formatted.map((linha) => (
                <span key={linha} className="block">
                  {linha}
                </span>
              ))}
            </address>
          ) : (
            <p className="mt-4 text-body text-ink/80">
              Nenhum endereço cadastrado.
            </p>
          )}
          <Link
            href="/conta/enderecos"
            prefetch={false}
            className="mt-4 inline-flex min-h-11 items-center font-mono text-label uppercase tracking-widest underline underline-offset-4"
          >
            Gerenciar
          </Link>
        </section>

        <section aria-labelledby="r-pedido" className={bloco}>
          <h2 id="r-pedido" className={rotulo}>
            Último pedido
          </h2>
          {ultimo ? (
            <>
              <p className="mt-4 text-body">{ultimo.name}</p>
              <p className="text-body text-ink/80">
                {dataLonga(ultimo.processedAt)}
              </p>
              <p className="text-body text-ink/80">
                {moeda(
                  ultimo.totalPrice.amount,
                  ultimo.totalPrice.currencyCode,
                )}
              </p>
            </>
          ) : (
            <>
              <p className="mt-4 text-body text-ink/80">
                Você ainda não fez pedidos.
              </p>
              <Link
                href="/loja"
                className="mt-4 inline-flex min-h-11 items-center font-mono text-label uppercase tracking-widest underline underline-offset-4"
              >
                Ver a loja
              </Link>
            </>
          )}
        </section>
      </div>
    </div>
  );
}

export default function ContaPage() {
  return (
    <Suspense fallback={<ContaEsqueleto />}>
      <Resumo />
    </Suspense>
  );
}
