// Validação e normalização de endereços brasileiros. Sem "use server": é importado
// tanto pelo formulário (navegador) quanto pelas ações (servidor).

export const ESTADOS = [
  ["AC", "Acre"],
  ["AL", "Alagoas"],
  ["AP", "Amapá"],
  ["AM", "Amazonas"],
  ["BA", "Bahia"],
  ["CE", "Ceará"],
  ["DF", "Distrito Federal"],
  ["ES", "Espírito Santo"],
  ["GO", "Goiás"],
  ["MA", "Maranhão"],
  ["MT", "Mato Grosso"],
  ["MS", "Mato Grosso do Sul"],
  ["MG", "Minas Gerais"],
  ["PA", "Pará"],
  ["PB", "Paraíba"],
  ["PR", "Paraná"],
  ["PE", "Pernambuco"],
  ["PI", "Piauí"],
  ["RJ", "Rio de Janeiro"],
  ["RN", "Rio Grande do Norte"],
  ["RS", "Rio Grande do Sul"],
  ["RO", "Rondônia"],
  ["RR", "Roraima"],
  ["SC", "Santa Catarina"],
  ["SP", "São Paulo"],
  ["SE", "Sergipe"],
  ["TO", "Tocantins"],
] as const;

export type CampoEndereco =
  | "firstName"
  | "lastName"
  | "address1"
  | "address2"
  | "city"
  | "zoneCode"
  | "zip"
  | "phoneNumber";

export type Valores = Record<CampoEndereco, string>;
export type ErrosEndereco = Partial<Record<CampoEndereco, string>>;

export type EstadoEndereco = {
  ok: boolean;
  mensagem: string;
  erros?: ErrosEndereco;
  valores?: Valores; // devolvidos para o formulário não apagar o que a pessoa digitou
} | null;

export const VAZIO: Valores = {
  firstName: "",
  lastName: "",
  address1: "",
  address2: "",
  city: "",
  zoneCode: "",
  zip: "",
  phoneNumber: "",
};

/** Os IDs de endereço da Shopify têm este formato. Rejeita qualquer outra coisa. */
export const idValido = (id: string) =>
  /^gid:\/\/shopify\/CustomerAddress\/\d+/.test(id);

/** (21) 99999-9999 -> +5521999999999. Devolve null se não der para entender. */
function telefoneE164(bruto: string): string | null {
  const d = bruto.replace(/\D/g, "");
  if (d.length === 10 || d.length === 11) return `+55${d}`;
  if ((d.length === 12 || d.length === 13) && d.startsWith("55"))
    return `+${d}`;
  return null;
}

type Leitura =
  | {
      ok: true;
      address: Record<string, string>;
      defaultAddress: boolean;
      valores: Valores;
    }
  | { ok: false; erros: ErrosEndereco; valores: Valores };

export function lerEndereco(fd: FormData): Leitura {
  const t = (nome: string) => String(fd.get(nome) ?? "").trim();
  const valores: Valores = {
    firstName: t("firstName"),
    lastName: t("lastName"),
    address1: t("address1"),
    address2: t("address2"),
    city: t("city"),
    zoneCode: t("zoneCode").toUpperCase(),
    zip: t("zip"),
    phoneNumber: t("phoneNumber"),
  };

  const erros: ErrosEndereco = {};
  if (!valores.firstName) erros.firstName = "Informe o nome.";
  if (!valores.lastName) erros.lastName = "Informe o sobrenome.";
  if (!valores.address1) erros.address1 = "Informe a rua e o número.";
  if (!valores.city) erros.city = "Informe a cidade.";
  if (!ESTADOS.some(([uf]) => uf === valores.zoneCode))
    erros.zoneCode = "Escolha o estado.";

  const cep = valores.zip.replace(/\D/g, "");
  if (cep.length !== 8) erros.zip = "Informe um CEP com 8 números.";

  for (const campo of ["firstName", "lastName", "city", "address2"] as const) {
    if (valores[campo].length > 100)
      erros[campo] = "Use no máximo 100 caracteres.";
  }
  if (valores.address1.length > 150)
    erros.address1 = "Use no máximo 150 caracteres.";

  const telefone = valores.phoneNumber ? telefoneE164(valores.phoneNumber) : "";
  if (telefone === null)
    erros.phoneNumber = "Use DDD e número, por exemplo (21) 99999-9999.";

  if (Object.keys(erros).length) return { ok: false, erros, valores };

  const address: Record<string, string> = {
    firstName: valores.firstName,
    lastName: valores.lastName,
    address1: valores.address1,
    address2: valores.address2,
    city: valores.city,
    zoneCode: valores.zoneCode,
    zip: `${cep.slice(0, 5)}-${cep.slice(5)}`,
    countryCode: "BR",
  };
  if (telefone) address.phoneNumber = telefone;

  return {
    ok: true,
    address,
    defaultAddress: fd.get("defaultAddress") === "on",
    valores,
  };
}
