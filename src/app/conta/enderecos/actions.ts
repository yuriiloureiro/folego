"use server";

import { redirect } from "next/navigation";
import { CustomerAuthError, customerFetch } from "@/lib/customer/api";
import { requireAccessToken } from "@/lib/customer/auth";
import {
  idValido,
  lerEndereco,
  type EstadoEndereco,
} from "@/lib/customer/enderecos";

type UserError = { field: string[] | null; message: string; code?: string };

const CRIAR = /* GraphQL */ `
  mutation CriarEndereco(
    $address: CustomerAddressInput!
    $defaultAddress: Boolean
  ) {
    customerAddressCreate(address: $address, defaultAddress: $defaultAddress) {
      customerAddress {
        id
      }
      userErrors {
        field
        message
        code
      }
    }
  }
`;

const ATUALIZAR = /* GraphQL */ `
  mutation AtualizarEndereco(
    $addressId: ID!
    $address: CustomerAddressInput
    $defaultAddress: Boolean
  ) {
    customerAddressUpdate(
      addressId: $addressId
      address: $address
      defaultAddress: $defaultAddress
    ) {
      customerAddress {
        id
      }
      userErrors {
        field
        message
        code
      }
    }
  }
`;

const EXCLUIR = /* GraphQL */ `
  mutation ExcluirEndereco($addressId: ID!) {
    customerAddressDelete(addressId: $addressId) {
      deletedAddressId
      userErrors {
        field
        message
        code
      }
    }
  }
`;

const FALHA = "Não foi possível salvar agora. Tente novamente.";

// Ações são endpoints públicos: cada uma confere a sessão por conta própria.
// Os redirect() ficam FORA dos try/catch: o Next os implementa lançando uma exceção.
async function salvar(
  id: string | null,
  formData: FormData,
): Promise<EstadoEndereco> {
  const accessToken = await requireAccessToken("/conta/enderecos");

  const lido = lerEndereco(formData);
  if (!lido.ok) {
    return {
      ok: false,
      mensagem: "Confira os campos destacados.",
      erros: lido.erros,
      valores: lido.valores,
    };
  }
  if (id !== null && !idValido(id)) {
    return { ok: false, mensagem: "Endereço inválido.", valores: lido.valores };
  }

  try {
    let erros: UserError[];
    if (id === null) {
      const r = await customerFetch<{
        customerAddressCreate: { userErrors: UserError[] };
      }>({
        query: CRIAR,
        variables: {
          address: lido.address,
          defaultAddress: lido.defaultAddress,
        },
        accessToken,
      });
      erros = r.customerAddressCreate.userErrors;
    } else {
      const r = await customerFetch<{
        customerAddressUpdate: { userErrors: UserError[] };
      }>({
        query: ATUALIZAR,
        variables: {
          addressId: id,
          address: lido.address,
          defaultAddress: lido.defaultAddress || null,
        },
        accessToken,
      });
      erros = r.customerAddressUpdate.userErrors;
    }
    if (erros.length)
      return { ok: false, mensagem: erros[0].message, valores: lido.valores };
  } catch (e) {
    if (e instanceof CustomerAuthError) {
      return {
        ok: false,
        mensagem: "Sua sessão expirou. Atualize a página e tente de novo.",
        valores: lido.valores,
      };
    }
    console.error("[conta/enderecos]", e instanceof Error ? e.message : e);
    return { ok: false, mensagem: FALHA, valores: lido.valores };
  }

  redirect("/conta/enderecos?aviso=salvo");
}

export async function criarEndereco(
  _anterior: EstadoEndereco,
  formData: FormData,
) {
  return salvar(null, formData);
}

export async function atualizarEndereco(
  _anterior: EstadoEndereco,
  formData: FormData,
) {
  return salvar(String(formData.get("id") ?? ""), formData);
}

export async function excluirEndereco(formData: FormData): Promise<void> {
  const accessToken = await requireAccessToken("/conta/enderecos");
  const id = String(formData.get("id") ?? "");
  let aviso = "excluido";

  if (!idValido(id)) {
    aviso = "erro";
  } else {
    try {
      const r = await customerFetch<{
        customerAddressDelete: { userErrors: UserError[] };
      }>({
        query: EXCLUIR,
        variables: { addressId: id },
        accessToken,
      });
      if (r.customerAddressDelete.userErrors.length) aviso = "erro";
    } catch (e) {
      console.error(
        "[conta/enderecos:excluir]",
        e instanceof Error ? e.message : e,
      );
      aviso = "erro";
    }
  }
  redirect(`/conta/enderecos?aviso=${aviso}`);
}

export async function tornarPadrao(formData: FormData): Promise<void> {
  const accessToken = await requireAccessToken("/conta/enderecos");
  const id = String(formData.get("id") ?? "");
  let aviso = "padrao";

  if (!idValido(id)) {
    aviso = "erro";
  } else {
    try {
      // Só o addressId e defaultAddress: não reenvia o endereço inteiro.
      const r = await customerFetch<{
        customerAddressUpdate: { userErrors: UserError[] };
      }>({
        query: ATUALIZAR,
        variables: { addressId: id, defaultAddress: true },
        accessToken,
      });
      if (r.customerAddressUpdate.userErrors.length) aviso = "erro";
    } catch (e) {
      console.error(
        "[conta/enderecos:padrao]",
        e instanceof Error ? e.message : e,
      );
      aviso = "erro";
    }
  }
  redirect(`/conta/enderecos?aviso=${aviso}`);
}
