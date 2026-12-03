import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import pochete from "@/assets/home/lookbook-pochete.webp";

export const metadata: Metadata = {
  title: "Sobre a Fôlego",
  description:
    "A Fôlego faz roupas simples para correr, treinar e descansar no próprio ritmo. Conheça a ideia por trás da marca.",
};

const PRINCIPIOS = [
  {
    n: "01",
    titulo: "Simples",
    texto:
      "Poucas cores, cortes limpos e nenhum logotipo gritando. A roupa fica em segundo plano para o movimento aparecer.",
  },
  {
    n: "02",
    titulo: "Leve",
    texto:
      "Tecidos técnicos e costuras planas, pensados para não marcar, não pesar e não incomodar do primeiro ao último quilômetro.",
  },
  {
    n: "03",
    titulo: "Sem pressa",
    texto:
      "Poucas peças por coleção, feitas para durar e combinar entre si. Menos para escolher, mais para usar.",
  },
];

const CREDITOS = [
  {
    rotulo: "Estúdio",
    valor: "Studio Saimiri",
    href: "https://studiosaimiri.com/pt",
  },
  { rotulo: "Design e desenvolvimento", valor: "Yuri Loureiro" },
  { rotulo: "Stack", valor: "Next.js, TypeScript, Tailwind CSS" },
  { rotulo: "Loja", valor: "Shopify (Storefront API), modo demonstração" },
  { rotulo: "Imagens", valor: "Geradas com inteligência artificial" },
];

export default function MarcaPage() {
  return (
    <main id="conteudo">
      {/* Abertura */}
      <header className="px-4 pb-4 pt-12 md:px-8 md:pt-20">
        <p className="font-mono text-label uppercase tracking-widest text-muted">
          ( Marca )
        </p>
        <h1 className="mt-3 font-display text-h1 leading-[0.9] tracking-tight">
          Sobre a <em className="font-serif font-normal">Fôlego</em>
        </h1>
        <p className="mt-10 max-w-4xl font-display text-[length:clamp(1.75rem,4vw,3.5rem)] leading-[1.05] tracking-tight md:mt-16">
          A Fôlego nasceu de uma pergunta simples: e se a roupa de treino
          pedisse menos atenção? Peças básicas, bem cortadas, em poucas cores,
          para quem corre, treina e descansa no próprio ritmo.
        </p>
      </header>

      {/* Conceito: o intervalo */}
      <section
        aria-labelledby="intervalo-titulo"
        className="px-4 pt-16 md:px-8 md:pt-24"
      >
        <div className="grid gap-10 md:grid-cols-2 md:items-center md:gap-16">
          <div className="relative aspect-[3/4] w-full max-w-md overflow-hidden bg-ink/[0.06] md:max-w-none">
            <Image
              src={pochete}
              alt="Mulher ajustando a pochete preta na cintura enquanto caminha pela trilha ao pôr do sol"
              fill
              sizes="(min-width: 768px) 50vw, 100vw"
              // É a maior imagem da primeira dobra: carrega logo, sem lazy loading
              preload
              fetchPriority="high"
              className="object-cover"
            />
          </div>
          <div>
            <p className="font-mono text-label uppercase tracking-widest text-muted">
              ( Intervalo )
            </p>
            <h2
              id="intervalo-titulo"
              className="mt-3 font-display text-h1 leading-[0.9] tracking-tight"
            >
              O tempo entre{" "}
              <em className="font-serif font-normal">uma passada e outra</em>
            </h2>
            <p className="mt-6 max-w-md text-body text-ink/80">
              Fôlego é a pausa em que o corpo se organiza para continuar. Por
              isso as nossas roupas servem tanto para o movimento quanto para o
              depois: o alongamento, a caminhada devagar, o minuto de respirar
              olhando o mar.
            </p>
            <Link
              href="/colecoes"
              className="mt-8 inline-flex min-h-12 items-center rounded-full bg-ink px-6 font-mono text-label uppercase tracking-widest text-bone hover:bg-ink/90"
            >
              Ver as coleções →
            </Link>
          </div>
        </div>
      </section>

      {/* Princípios */}
      <section
        aria-labelledby="principios-titulo"
        className="px-4 pt-16 md:px-8 md:pt-24"
      >
        <p className="font-mono text-label uppercase tracking-widest text-muted">
          ( Princípios )
        </p>
        <h2
          id="principios-titulo"
          className="mt-3 font-display text-h1 leading-[0.9] tracking-tight"
        >
          Três ideias,{" "}
          <em className="font-serif font-normal">nenhum exagero</em>
        </h2>

        <ol className="mt-10 border-b border-ink/15 md:mt-14">
          {PRINCIPIOS.map((p) => (
            <li
              key={p.n}
              className="grid gap-3 border-t border-ink/15 py-8 md:grid-cols-[8rem_1fr_1.2fr] md:gap-8 md:py-10"
            >
              <p className="font-mono text-label tracking-widest text-muted">
                {p.n}
              </p>
              <h3 className="font-display text-h2 leading-[0.95] tracking-tight">
                {p.titulo}
              </h3>
              <p className="max-w-md text-body text-ink/80">{p.texto}</p>
            </li>
          ))}
        </ol>
      </section>

      {/* Sobre o projeto: transparência de portfólio */}
      <section
        aria-labelledby="projeto-titulo"
        className="px-4 pb-24 pt-16 md:px-8 md:pb-32 md:pt-24"
      >
        <div className="border border-ink/15 bg-ink/[0.04] p-6 md:p-12">
          <p className="font-mono text-label uppercase tracking-widest text-muted">
            ( Projeto )
          </p>
          <h2
            id="projeto-titulo"
            className="mt-3 font-display text-h1 leading-[0.9] tracking-tight"
          >
            Uma marca <em className="font-serif font-normal">de mentira</em>
          </h2>
          <p className="mt-6 max-w-xl text-body text-ink/80">
            A Fôlego não existe de verdade: é um projeto de portfólio do Studio
            Saimiri, criado para mostrar uma loja completa, do design ao
            carrinho conectado à Shopify. Nenhuma venda é real e todas as
            imagens foram geradas por inteligência artificial.
          </p>

          <dl className="mt-10 grid gap-x-8 gap-y-6 sm:grid-cols-2 md:mt-14">
            {CREDITOS.map((c) => (
              <div key={c.rotulo} className="border-t border-ink/15 pt-4">
                <dt className="font-mono text-label uppercase tracking-widest text-muted">
                  {c.rotulo}
                </dt>
                <dd className="mt-2 text-body">
                  {c.href ? (
                    <a
                      href={c.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="underline underline-offset-4 hover:no-underline"
                    >
                      {c.valor}
                      <span className="sr-only"> (abre em nova aba)</span>
                    </a>
                  ) : (
                    c.valor
                  )}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </section>
    </main>
  );
}
