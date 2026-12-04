import { Suspense } from "react";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { customerFetch } from "@/lib/customer/api";
import { comSessao } from "@/lib/customer/auth";
import { dataLonga, moeda } from "@/lib/customer/format";
import {
  idPedidoValido,
  rotuloEnvio,
  rotuloPagamento,
} from "@/lib/customer/pedidos";
import { ContaEsqueleto } from "../../ContaEsqueleto";

export const metadata: Metadata = { title: "Pedido" };

const QUERY = /* GraphQL */ `
  query ContaPedido($id: ID!) {
    order(id: $id) {
      name
      processedAt
      financialStatus
      fulfillmentStatus
      statusPageUrl
      subtotal {
        amount
        currencyCode
      }
      totalShipping {
        amount
        currencyCode
      }
      totalTax {
        amount
        currencyCode
      }
      totalPrice {
        amount
        currencyCode
      }
      shippingAddress {
        formatted(withName: true)
      }
      lineItems(first: 50) {
        nodes {
          id
          name
          variantTitle
          quantity
          image {
            url
          }
          totalPrice {
            amount
            currencyCode
          }
        }
      }
    }
  }
`;

type Dinheiro = { amount: string; currencyCode: string } | null;

type Pedido = {
  name: string;
  processedAt: string;
  financialStatus: string | null;
  fulfillmentStatus: string;
  statusPageUrl: string;
  subtotal: Dinheiro;
  totalShipping: Dinheiro;
  totalTax: Dinheiro;
  totalPrice: Dinheiro;
  shippingAddress: { formatted: string[] } | null;
  lineItems: {
    nodes: {
      id: string;
      name: string;
      variantTitle: string | null;
      quantity: number;
      image: { url: string } | null;
      totalPrice: Dinheiro;
    }[];
  };
};

const rotulo = "font-mono text-label uppercase tracking-widest text-muted";

function Linha({
  titulo,
  valor,
  forte = false,
}: {
  titulo: string;
  valor: Dinheiro;
  forte?: boolean;
}) {
  if (!valor) return null;
  return (
    <div className="flex items-baseline justify-between gap-4">
      <dt
        className={
          forte ? "font-mono text-label uppercase tracking-widest" : rotulo
        }
      >
        {titulo}
      </dt>
      <dd
        className={
          forte ? "font-display text-h2 leading-none" : "font-mono text-label"
        }
      >
        {moeda(valor.amount, valor.currencyCode)}
      </dd>
    </div>
  );
}

async function Detalhe({
  searchParams,
}: {
  searchParams: Promise<{ id?: string }>;
}) {
  const { id } = await searchParams;
  if (!id || !idPedidoValido(id)) notFound();

  const { order } = await comSessao(
    `/conta/pedidos/ver?id=${encodeURIComponent(id)}`,
    (accessToken) =>
      customerFetch<{ order: Pedido | null }>({
        query: QUERY,
        variables: { id },
        accessToken,
      }),
  );
  // A API devolve null para pedido de outro cliente: cai no 404, sem vazar nada.
  if (!order) notFound();

  return (
    <>
      <p className="mt-4 font-mono text-label uppercase tracking-widest text-muted">
        {dataLonga(order.processedAt)}
      </p>
      <p className="mt-3 font-mono text-label uppercase tracking-widest">
        {rotuloPagamento(order.financialStatus)} ·{" "}
        {rotuloEnvio(order.fulfillmentStatus)}
      </p>

      <ul className="mt-10 divide-y divide-ink/15 border-y border-ink/15">
        {order.lineItems.nodes.map((i) => (
          <li key={i.id} className="flex gap-4 py-5">
            <div className="relative aspect-square w-20 shrink-0 bg-stone/20">
              {i.image ? (
                // Decorativa: o nome do produto já está escrito ao lado
                <Image
                  src={i.image.url}
                  alt=""
                  fill
                  sizes="80px"
                  className="object-contain"
                />
              ) : null}
            </div>
            <div className="flex min-w-0 flex-1 items-start justify-between gap-4">
              <div className="min-w-0">
                <p className="text-body font-medium leading-snug">{i.name}</p>
                {i.variantTitle && i.variantTitle !== "Default Title" ? (
                  <p className={`mt-1 ${rotulo}`}>{i.variantTitle}</p>
                ) : null}
                <p className={`mt-1 ${rotulo}`}>Qtd. {i.quantity}</p>
              </div>
              {i.totalPrice ? (
                <p className="shrink-0 font-mono text-label">
                  {moeda(i.totalPrice.amount, i.totalPrice.currencyCode)}
                </p>
              ) : null}
            </div>
          </li>
        ))}
      </ul>

      <dl className="mt-8 grid max-w-md gap-3">
        <Linha titulo="Subtotal" valor={order.subtotal} />
        <Linha titulo="Frete" valor={order.totalShipping} />
        <Linha titulo="Impostos" valor={order.totalTax} />
        <div className="mt-2 border-t border-ink/15 pt-4">
          <Linha titulo="Total" valor={order.totalPrice} forte />
        </div>
      </dl>

      {order.shippingAddress ? (
        <section className="mt-10">
          <h2 className={rotulo}>Endereço de entrega</h2>
          <address className="mt-3 text-body not-italic text-ink/80">
            {order.shippingAddress.formatted.map((linha, n) => (
              <span key={n} className="block">
                {linha}
              </span>
            ))}
          </address>
        </section>
      ) : null}

      <a
        href={order.statusPageUrl}
        className="mt-10 inline-flex min-h-11 items-center font-mono text-label uppercase tracking-widest underline underline-offset-4"
      >
        Acompanhar na página da Shopify
      </a>
    </>
  );
}

export default function PedidoPage({
  searchParams,
}: {
  searchParams: Promise<{ id?: string }>;
}) {
  return (
    <div>
      <Link
        href="/conta/pedidos"
        prefetch={false}
        className="inline-flex min-h-11 items-center font-mono text-label uppercase tracking-widest underline underline-offset-4"
      >
        ← Todos os pedidos
      </Link>
      <h1 className="mt-4 font-display text-h1 leading-[0.9] tracking-tight">
        <em className="font-serif font-normal">Pedido</em>
      </h1>
      <Suspense fallback={<ContaEsqueleto />}>
        <Detalhe searchParams={searchParams} />
      </Suspense>
    </div>
  );
}
