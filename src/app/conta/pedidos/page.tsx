import { Suspense } from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { customerFetch } from "@/lib/customer/api";
import { comSessao } from "@/lib/customer/auth";
import { dataLonga, moeda } from "@/lib/customer/format";
import { rotuloEnvio, rotuloPagamento } from "@/lib/customer/pedidos";
import { ContaEsqueleto } from "../ContaEsqueleto";

export const metadata: Metadata = { title: "Pedidos" };

const QUERY = /* GraphQL */ `
  query ContaPedidos {
    customer {
      orders(first: 20, reverse: true) {
        nodes {
          id
          name
          processedAt
          financialStatus
          fulfillmentStatus
          totalPrice {
            amount
            currencyCode
          }
          lineItems(first: 3) {
            nodes {
              name
              quantity
            }
          }
        }
      }
    }
  }
`;

type Pedido = {
  id: string;
  name: string;
  processedAt: string;
  financialStatus: string | null;
  fulfillmentStatus: string;
  totalPrice: { amount: string; currencyCode: string };
  lineItems: { nodes: { name: string; quantity: number }[] };
};

async function Lista() {
  const { customer } = await comSessao("/conta/pedidos", (accessToken) =>
    customerFetch<{ customer: { orders: { nodes: Pedido[] } } }>({
      query: QUERY,
      accessToken,
    }),
  );
  const pedidos = customer.orders.nodes;

  if (pedidos.length === 0) {
    return (
      <div className="mt-10">
        <p className="text-body text-ink/80">
          Você ainda não fez nenhum pedido.
        </p>
        <Link
          href="/loja"
          className="mt-6 inline-flex min-h-12 items-center rounded-full bg-ink px-6 font-mono text-label uppercase tracking-widest text-bone hover:bg-ink/90"
        >
          Ver a loja
        </Link>
      </div>
    );
  }

  return (
    <ul className="mt-10 grid gap-4">
      {pedidos.map((p) => {
        const itens = p.lineItems.nodes
          .map((i) => `${i.quantity}× ${i.name}`)
          .join(", ");
        return (
          <li key={p.id}>
            <Link
              href={`/conta/pedidos/ver?id=${encodeURIComponent(p.id)}`}
              prefetch={false}
              className="block border border-ink/15 p-6 transition-colors hover:border-ink/40 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink"
            >
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <p className="font-display text-h3 leading-none">{p.name}</p>
                <p className="font-mono text-label">
                  {moeda(p.totalPrice.amount, p.totalPrice.currencyCode)}
                </p>
              </div>
              <p className="mt-2 font-mono text-label uppercase tracking-widest text-muted">
                {dataLonga(p.processedAt)}
              </p>
              {itens ? (
                <p className="mt-3 text-body text-ink/80">{itens}</p>
              ) : null}
              <p className="mt-3 font-mono text-label uppercase tracking-widest">
                {rotuloPagamento(p.financialStatus)} ·{" "}
                {rotuloEnvio(p.fulfillmentStatus)}
              </p>
            </Link>
          </li>
        );
      })}
    </ul>
  );
}

export default function PedidosPage() {
  return (
    <div>
      <h1 className="font-display text-h1 leading-[0.9] tracking-tight">
        <em className="font-serif font-normal">Pedidos</em>
      </h1>
      <Suspense fallback={<ContaEsqueleto />}>
        <Lista />
      </Suspense>
    </div>
  );
}
