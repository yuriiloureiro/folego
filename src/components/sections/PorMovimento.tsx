import Image from "next/image";
import Link from "next/link";
import corrida from "@/assets/home/movimento-corrida.webp";
import treino from "@/assets/home/movimento-treino.webp";
import recuperacao from "@/assets/home/movimento-recuperacao.webp";

const MOVIMENTOS = [
  {
    titulo: "Corrida",
    texto: "Leves, para acompanhar a passada",
    href: "/loja?movimento=corrida",
    imagem: corrida,
  },
  {
    titulo: "Treino",
    texto: "Liberdade para se mover",
    href: "/loja?movimento=treino",
    imagem: treino,
  },
  {
    titulo: "Recuperação",
    texto: "Conforto para o depois",
    href: "/loja?movimento=recuperacao",
    imagem: recuperacao,
  },
];

export default function PorMovimento() {
  return (
    <section
      aria-labelledby="movimento-titulo"
      className="px-4 pb-12 pt-6 md:px-8 md:pb-16 md:pt-10"
    >
      {/* Cabeçalho no mesmo padrão da seção de novidades */}
      <div className="mb-10 flex items-end justify-between gap-6">
        <div>
          <p className="font-mono text-label uppercase tracking-widest text-muted">
            ( Categorias )
          </p>
          <h2
            id="movimento-titulo"
            className="mt-3 font-display text-h1 leading-[0.9] tracking-tight"
          >
            Por <em className="font-serif font-normal">movimento</em>
          </h2>
        </div>
        <Link
          href="/loja"
          className="inline-flex min-h-11 shrink-0 items-center font-mono text-label uppercase tracking-widest underline-offset-4 hover:underline"
        >
          Ver tudo →
        </Link>
      </div>

      {/* Celular: carrossel com snap. Desktop: 3 colunas. */}
      <ul className="-mx-4 flex snap-x snap-mandatory scroll-px-4 gap-3 overflow-x-auto px-4 pb-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden md:mx-0 md:grid md:grid-cols-3 md:gap-4 md:overflow-visible md:px-0 md:pb-0">
        {MOVIMENTOS.map((m, i) => (
          <li
            key={m.titulo}
            className="w-[78vw] max-w-sm shrink-0 snap-start md:w-auto md:max-w-none"
          >
            <Link
              href={m.href}
              className="group relative block aspect-[3/4] overflow-hidden bg-ink/[0.06]"
            >
              {/* alt vazio de propósito: o texto do link já nomeia o cartão */}
              <Image
                src={m.imagem}
                alt=""
                fill
                sizes="(min-width: 768px) 33vw, 78vw"
                className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04] motion-reduce:transition-none"
              />
              {/* Degradê escuro embaixo garante contraste do texto sobre o céu claro */}
              <span
                aria-hidden
                className="absolute inset-0 bg-gradient-to-t from-ink/75 via-ink/10 to-transparent"
              />
              <span className="absolute inset-x-0 bottom-0 p-4 text-bone md:p-6">
                <span
                  aria-hidden
                  className="mb-2 block font-mono text-label tracking-widest text-bone/80"
                >
                  0{i + 1}
                </span>
                <span className="block font-display text-h2 leading-none tracking-tight">
                  {m.titulo}
                </span>
                <span className="mt-2 block font-mono text-label uppercase tracking-widest text-bone/85">
                  {m.texto}
                </span>
                <span className="sr-only"> — ver peças</span>
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
