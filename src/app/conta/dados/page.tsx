import { Suspense } from "react";
import type { Metadata } from "next";
import { customerFetch } from "@/lib/customer/api";
import { comSessao } from "@/lib/customer/auth";
import { ContaEsqueleto } from "../ContaEsqueleto";
import { DadosForm } from "./DadosForm";

export const metadata: Metadata = { title: "Dados pessoais" };

const QUERY = /* GraphQL */ `
  query ContaDados {
    customer {
      firstName
      lastName
      emailAddress {
        emailAddress
      }
    }
  }
`;

type Resposta = {
  customer: {
    firstName: string | null;
    lastName: string | null;
    emailAddress: { emailAddress: string } | null;
  };
};

async function Dados() {
  const { customer: c } = await comSessao("/conta/dados", (accessToken) =>
    customerFetch<Resposta>({ query: QUERY, accessToken }),
  );
  return (
    <DadosForm
      firstName={c.firstName ?? ""}
      lastName={c.lastName ?? ""}
      email={c.emailAddress?.emailAddress ?? ""}
    />
  );
}

export default function DadosPage() {
  return (
    <div>
      <h1 className="font-display text-h1 leading-[0.9] tracking-tight">
        Dados <em className="font-serif font-normal">pessoais</em>
      </h1>
      <Suspense fallback={<ContaEsqueleto />}>
        <Dados />
      </Suspense>
    </div>
  );
}
