"use client";

import Link from "next/link";
import { useActionState } from "react";
import {
  ESTADOS,
  type CampoEndereco,
  type EstadoEndereco,
  type Valores,
} from "@/lib/customer/enderecos";
import { atualizarEndereco, criarEndereco } from "./actions";

const rotulo = "font-mono text-label uppercase tracking-widest text-muted";
const entrada =
  "mt-2 min-h-12 w-full border border-ink/30 bg-transparent px-4 text-body focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink";

// Declarado FORA do componente principal: assim o React mantém o mesmo tipo
// de componente entre renderizações e não reinicia o campo.
function Campo({
  nome,
  titulo,
  autoComplete,
  valor,
  erro,
  inputMode,
  placeholder,
  required = true,
}: {
  nome: CampoEndereco;
  titulo: string;
  autoComplete: string;
  valor: string;
  erro?: string;
  inputMode?: "numeric" | "tel";
  placeholder?: string;
  required?: boolean;
}) {
  return (
    <div>
      <label htmlFor={nome} className={rotulo}>
        {titulo}
      </label>
      <input
        id={nome}
        name={nome}
        type="text"
        defaultValue={valor}
        autoComplete={autoComplete}
        inputMode={inputMode}
        placeholder={placeholder}
        required={required}
        aria-invalid={erro ? true : undefined}
        aria-describedby={erro ? `${nome}-erro` : undefined}
        className={entrada}
      />
      {erro ? (
        <p id={`${nome}-erro`} className="mt-2 text-body">
          {erro}
        </p>
      ) : null}
    </div>
  );
}

type Props = {
  modo: "novo" | "editar";
  inicial: Valores;
  id?: string;
  padrao?: boolean;
};

export function EnderecoForm({ modo, inicial, id, padrao = false }: Props) {
  const [estado, acao, pendente] = useActionState<EstadoEndereco, FormData>(
    modo === "novo" ? criarEndereco : atualizarEndereco,
    null,
  );
  // Depois de um erro, o servidor devolve o que a pessoa digitou.
  const v = estado?.valores ?? inicial;
  const erros = estado?.erros ?? {};

  return (
    <form action={acao} className="mt-10 max-w-2xl" noValidate>
      {id ? <input type="hidden" name="id" value={id} /> : null}

      <div className="grid gap-6 md:grid-cols-2">
        <Campo
          nome="firstName"
          titulo="Nome"
          autoComplete="given-name"
          valor={v.firstName}
          erro={erros.firstName}
        />
        <Campo
          nome="lastName"
          titulo="Sobrenome"
          autoComplete="family-name"
          valor={v.lastName}
          erro={erros.lastName}
        />
        <div className="md:col-span-2">
          <Campo
            nome="address1"
            titulo="Endereço (rua e número)"
            autoComplete="address-line1"
            valor={v.address1}
            erro={erros.address1}
          />
        </div>
        <div className="md:col-span-2">
          <Campo
            nome="address2"
            titulo="Complemento (opcional)"
            autoComplete="address-line2"
            valor={v.address2}
            erro={erros.address2}
            required={false}
          />
        </div>
        <Campo
          nome="zip"
          titulo="CEP"
          autoComplete="postal-code"
          inputMode="numeric"
          placeholder="00000-000"
          valor={v.zip}
          erro={erros.zip}
        />
        <Campo
          nome="city"
          titulo="Cidade"
          autoComplete="address-level2"
          valor={v.city}
          erro={erros.city}
        />

        <div>
          <label htmlFor="zoneCode" className={rotulo}>
            Estado
          </label>
          <select
            id="zoneCode"
            name="zoneCode"
            defaultValue={v.zoneCode}
            autoComplete="address-level1"
            required
            aria-invalid={erros.zoneCode ? true : undefined}
            aria-describedby={erros.zoneCode ? "zoneCode-erro" : undefined}
            className={entrada}
          >
            <option value="">Selecione</option>
            {ESTADOS.map(([uf, nome]) => (
              <option key={uf} value={uf}>
                {nome}
              </option>
            ))}
          </select>
          {erros.zoneCode ? (
            <p id="zoneCode-erro" className="mt-2 text-body">
              {erros.zoneCode}
            </p>
          ) : null}
        </div>

        <Campo
          nome="phoneNumber"
          titulo="Telefone (opcional)"
          autoComplete="tel"
          inputMode="tel"
          placeholder="(21) 99999-9999"
          valor={v.phoneNumber}
          erro={erros.phoneNumber}
          required={false}
        />
      </div>

      <div className="mt-6">
        <p className="text-body text-ink/80">País: Brasil</p>
        <label className="mt-4 flex min-h-11 items-center gap-3 text-body">
          <input
            type="checkbox"
            name="defaultAddress"
            defaultChecked={padrao}
            className="size-5 accent-ink"
          />
          Usar como endereço padrão
        </label>
      </div>

      <div className="mt-8 flex flex-wrap items-center gap-6">
        <button
          type="submit"
          disabled={pendente}
          className="inline-flex min-h-12 items-center rounded-full bg-ink px-6 font-mono text-label uppercase tracking-widest text-bone hover:bg-ink/90 disabled:opacity-60"
        >
          {pendente ? "Salvando…" : "Salvar endereço"}
        </button>
        <Link
          href="/conta/enderecos"
          prefetch={false}
          className="inline-flex min-h-11 items-center font-mono text-label uppercase tracking-widest underline underline-offset-4"
        >
          Cancelar
        </Link>
      </div>

      <p
        role={estado && !estado.ok ? "alert" : "status"}
        className="mt-6 min-h-6 text-body"
      >
        {estado?.mensagem}
      </p>
    </form>
  );
}
