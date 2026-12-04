import { Suspense } from "react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { customerFetch } from "@/lib/customer/api";
import { comSessao } from "@/lib/customer/auth";
import { idValido, type Valores } from "@/lib/customer/enderecos";
import { ContaEsqueleto } from "../../ContaEsqueleto";
import { EnderecoForm } from "../EnderecoForm";

export const metadata: Metadata = { title: "Editar endereço" };

const QUERY = /* GraphQL */ `
  query ContaEnderecoEditar {
    customer {
      defaultAddress {
        id
      }
      addresses(first: 20) {
        nodes {
          id
          firstName
          lastName
          address1
          address2
          city
          zoneCode
          zip
          phoneNumber
        }
      }
    }
  }
`;

type Endereco = {
  id: string;
  firstName: string | null;
  lastName: string | null;
  address1: string | null;
  address2: string | null;
  city: string | null;
  zoneCode: string | null;
  zip: string | null;
  phoneNumber: string | null;
};

type Resposta = {
  customer: {
    defaultAddress: { id: string } | null;
    addresses: { nodes: Endereco[] };
  };
};

async function Editar({
  searchParams,
}: {
  searchParams: Promise<{ id?: string }>;
}) {
  const { id } = await searchParams;
  if (!id || !idValido(id)) notFound();

  const { customer } = await comSessao(
    `/conta/enderecos/editar?id=${encodeURIComponent(id)}`,
    (accessToken) => customerFetch<Resposta>({ query: QUERY, accessToken }),
  );
  const a = customer.addresses.nodes.find((n) => n.id === id);
  if (!a) notFound();

  const inicial: Valores = {
    firstName: a.firstName ?? "",
    lastName: a.lastName ?? "",
    address1: a.address1 ?? "",
    address2: a.address2 ?? "",
    city: a.city ?? "",
    zoneCode: a.zoneCode ?? "",
    zip: a.zip ?? "",
    phoneNumber: a.phoneNumber ?? "",
  };
  return (
    <EnderecoForm
      modo="editar"
      id={id}
      inicial={inicial}
      padrao={customer.defaultAddress?.id === id}
    />
  );
}

export default function EditarPage({
  searchParams,
}: {
  searchParams: Promise<{ id?: string }>;
}) {
  return (
    <div>
      <h1 className="font-display text-h1 leading-[0.9] tracking-tight">
        Editar <em className="font-serif font-normal">endereço</em>
      </h1>
      <Suspense fallback={<ContaEsqueleto />}>
        <Editar searchParams={searchParams} />
      </Suspense>
    </div>
  );
}
