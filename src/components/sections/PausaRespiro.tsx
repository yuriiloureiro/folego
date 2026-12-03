"use client";

import Link from "next/link";
import { useEffect, useState, type CSSProperties } from "react";

const INSPIRAR = 4; // segundos
const EXPIRAR = 6;
const CICLO = INSPIRAR + EXPIRAR;
const TOTAL = 60;

type Estado = "parado" | "rodando" | "fim";

function formatarTempo(s: number) {
  const m = Math.floor(s / 60);
  return `${m}:${String(s % 60).padStart(2, "0")}`;
}

export function PausaRespiro() {
  const [estado, setEstado] = useState<Estado>("parado");
  const [segundos, setSegundos] = useState(0);

  // Um único intervalo de 1s, que só existe enquanto a pausa está rodando.
  useEffect(() => {
    if (estado !== "rodando") return;
    let decorrido = 0;
    const id = window.setInterval(() => {
      decorrido += 1;
      setSegundos(decorrido);
      if (decorrido >= TOTAL) {
        window.clearInterval(id);
        setEstado("fim");
      }
    }, 1000);
    return () => window.clearInterval(id);
  }, [estado]);

  function iniciar() {
    setSegundos(0);
    setEstado("rodando");
  }

  function parar() {
    setEstado("parado");
    setSegundos(0);
  }

  // A fase é calculada a partir do tempo: nada de timers encadeados.
  const noCiclo = segundos % CICLO;
  const fase =
    estado !== "rodando" ? estado : noCiclo < INSPIRAR ? "inspirar" : "expirar";

  const restanteNaFase =
    fase === "inspirar"
      ? INSPIRAR - noCiclo
      : fase === "expirar"
        ? CICLO - noCiclo
        : 0;

  const escala = fase === "inspirar" ? 1 : fase === "expirar" ? 0.5 : 0.7;
  const duracao =
    fase === "inspirar" ? "4s" : fase === "expirar" ? "6s" : "600ms";

  const textoFase =
    fase === "inspirar"
      ? "Inspire"
      : fase === "expirar"
        ? "Expire"
        : fase === "fim"
          ? "Pronto."
          : "Pronto?";

  const botao =
    "inline-flex min-h-12 items-center rounded-full px-6 font-mono text-label uppercase tracking-widest focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-bone";

  return (
    <section
      aria-labelledby="pausa-titulo"
      className="bg-ink px-4 py-20 text-bone md:px-8 md:py-32"
    >
      <div className="grid gap-10 md:grid-cols-2 md:items-center md:gap-x-16 md:gap-y-8">
        <div>
          <p className="font-mono text-label uppercase tracking-widest text-bone/70">
            ( Pausa )
          </p>
          <h2
            id="pausa-titulo"
            className="mt-3 font-display text-h1 leading-[0.9] tracking-tight"
          >
            Pausa de <em className="font-serif font-normal">um minuto</em>
          </h2>
          <p className="mt-6 max-w-md text-body text-bone/80">
            Quatro segundos para inspirar, seis para soltar o ar. Seis ciclos e
            pronto. Sem pressa, sem nada para entregar.
          </p>
        </div>

        {/* Círculo: no desktop ocupa a coluna da direita, nas duas linhas */}
        <div className="md:col-start-2 md:row-span-2 md:row-start-1">
          <div className="relative mx-auto grid aspect-square w-[min(78vw,26rem)] place-items-center">
            {/* Anel fixo: mostra o tamanho máximo do fôlego */}
            <div
              aria-hidden
              className="absolute inset-0 rounded-full border border-bone/20"
            />
            {/* Círculo que cresce e encolhe. Com movimento reduzido ele fica parado. */}
            <div
              aria-hidden
              className="absolute inset-0 rounded-full border border-bone/50 bg-gradient-to-b from-bone/25 to-bone/5 scale-[var(--escala)] transition-transform ease-in-out motion-reduce:scale-100 motion-reduce:transition-none"
              style={
                {
                  "--escala": escala,
                  transitionDuration: duracao,
                } as CSSProperties
              }
            />
            {/* Texto fixo no centro (não escala junto com o círculo) */}
            <div aria-hidden className="relative text-center">
              <p className="font-display text-h2 leading-none tracking-tight">
                {textoFase}
              </p>
              <p className="mt-3 h-4 font-mono text-label tracking-widest text-bone/70">
                {estado === "rodando" ? restanteNaFase : ""}
              </p>
            </div>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-4">
          {estado === "rodando" ? (
            <button
              type="button"
              onClick={parar}
              className={`${botao} border border-bone/60 hover:bg-bone/10`}
            >
              Parar
            </button>
          ) : (
            <button
              type="button"
              onClick={iniciar}
              className={`${botao} bg-bone text-ink hover:bg-bone/90`}
            >
              {estado === "fim" ? "Recomeçar" : "Começar"}
            </button>
          )}
          {estado === "fim" && (
            <Link
              href="/loja"
              className={`${botao} border border-bone/60 hover:bg-bone/10`}
            >
              Ver as peças
            </Link>
          )}
          <p
            aria-hidden
            className="font-mono text-label tracking-widest text-bone/70"
          >
            {formatarTempo(
              estado === "rodando"
                ? TOTAL - segundos
                : estado === "fim"
                  ? 0
                  : TOTAL,
            )}
          </p>
        </div>
      </div>

      {/* Anúncio para leitor de tela: só a instrução da fase, sem repetir o resto */}
      <p className="sr-only" aria-live="polite">
        {estado === "rodando"
          ? fase === "inspirar"
            ? "Inspire"
            : "Expire"
          : estado === "fim"
            ? "Pausa concluída"
            : ""}
      </p>
    </section>
  );
}
