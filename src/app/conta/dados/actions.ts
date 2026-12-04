"use server";

import { customerFetch, CustomerAuthError } from "@/lib/customer/api";
import { requireAccessToken } from "@/lib/customer/auth";

export type EstadoDados = { ok: boolean; mensagem: string } | null;

const MUTATION = /* GraphQL */ `
  mutation AtualizarDados($input: CustomerUpdateInput!) {
    customerUpdate(input: $input) {
      customer {
        firstName
        lastName
      }
      userErrors {
        field
        message
      }
    }
  }
`;

type Resposta = {
  customerUpdate: { userErrors: { field: string[] | null; message: string }[] };
};

export async function atualizarDados(
  _anterior: EstadoDados,
  formData: FormData,
): Promise<EstadoDados> {
  // Ações são endpoints públicos: confira a sessão AQUI, não só na página.
  // (Fica fora do try: o redirect do Next funciona lançando uma exceção.)
  const accessToken = await requireAccessToken("/conta/dados");

  const firstName = String(formData.get("firstName") ?? "").trim();
  const lastName = String(formData.get("lastName") ?? "").trim();

  if (!firstName) return { ok: false, mensagem: "Informe o seu nome." };
  if (firstName.length > 60 || lastName.length > 60) {
    return {
      ok: false,
      mensagem: "Use no máximo 60 caracteres em cada campo.",
    };
  }

  try {
    const data = await customerFetch<Resposta>({
      query: MUTATION,
      variables: { input: { firstName, lastName } },
      accessToken,
    });
    const erro = data.customerUpdate.userErrors[0];
    if (erro) return { ok: false, mensagem: erro.message };
    return { ok: true, mensagem: "Dados atualizados." };
  } catch (e) {
    if (e instanceof CustomerAuthError) {
      return {
        ok: false,
        mensagem: "Sua sessão expirou. Atualize a página e tente de novo.",
      };
    }
    console.error("[conta/dados]", e instanceof Error ? e.message : e);
    return {
      ok: false,
      mensagem: "Não foi possível salvar agora. Tente novamente.",
    };
  }
}
