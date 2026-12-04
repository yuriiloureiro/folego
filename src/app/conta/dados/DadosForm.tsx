"use client";

import { useActionState } from "react";
import { atualizarDados, type EstadoDados } from "./actions";

const campo =
  "mt-2 min-h-12 w-full border border-ink/30 bg-transparent px-4 text-body focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink";
const rotulo = "font-mono text-label uppercase tracking-widest text-muted";

export function DadosForm({
  firstName,
  lastName,
  email,
}: {
  firstName: string;
  lastName: string;
  email: string;
}) {
  const [estado, acao, pendente] = useActionState<EstadoDados, FormData>(
    atualizarDados,
    null,
  );

  return (
    <form action={acao} className="mt-10 max-w-xl space-y-6" noValidate>
      <div>
        <label htmlFor="firstName" className={rotulo}>
          Nome
        </label>
        <input
          id="firstName"
          name="firstName"
          type="text"
          defaultValue={firstName}
          autoComplete="given-name"
          maxLength={60}
          required
          className={campo}
        />
      </div>

      <div>
        <label htmlFor="lastName" className={rotulo}>
          Sobrenome
        </label>
        <input
          id="lastName"
          name="lastName"
          type="text"
          defaultValue={lastName}
          autoComplete="family-name"
          maxLength={60}
          className={campo}
        />
      </div>

      <div>
        <p className={rotulo}>E-mail</p>
        <p className="mt-2 text-body">{email}</p>
        <p className="mt-1 text-body text-ink/80">
          O e-mail é o seu acesso à conta e não pode ser alterado aqui.
        </p>
      </div>

      <div className="flex flex-wrap items-center gap-6">
        <button
          type="submit"
          disabled={pendente}
          className="inline-flex min-h-12 items-center rounded-full bg-ink px-6 font-mono text-label uppercase tracking-widest text-bone hover:bg-ink/90 disabled:opacity-60"
        >
          {pendente ? "Salvando…" : "Salvar"}
        </button>

        {/* Leitores de tela anunciam o resultado */}
        <p
          role={estado && !estado.ok ? "alert" : "status"}
          className={`text-body ${estado && !estado.ok ? "text-ink" : "text-ink/80"}`}
        >
          {estado?.mensagem}
        </p>
      </div>
    </form>
  );
}
