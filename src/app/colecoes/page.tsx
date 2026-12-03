import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { getProducts } from "@/lib/shopify/products";
import corrida from "@/assets/home/colecao-corrida.webp";
import treino from "@/assets/home/lookbook-regata.webp";
import recuperacao from "@/assets/home/lookbook-jogger.webp";

export const metadata: Metadata = {
  title: "Coleções",
  description:
    "As coleções Fôlego: corrida, treino e recuperação. Roupas simples para o movimento e para o intervalo.",
};

// "tipo" é o productType cadastrado na Shopify; "slug" é o que a /loja entende
const COLECOES = [
  {
    slug: "corrida",
    tipo: "Corrida",
    titulo: "Corrida",
    frase: "Leve, que acompanha a passada e some no corpo.",
    imagem: corrida,
    alt: "Mulher correndo de lado numa trilha ao pôr do sol, vestindo camiseta pedra e short preto",
  },
  {
    slug: "treino",
    tipo: "Treino",
    titulo: "Treino",
    frase: "Liberdade para alongar, agachar e se mover sem pensar na roupa.",
    imagem: treino,
    alt: "Mulher se alongando com os braços para o alto ao pôr do sol, vestindo regata bone e short preto",
  },
  {
    slug: "recuperacao",
    tipo: "Recuperação",
    titulo: "Recuperação",
    frase: "Conforto para o depois: caminhar devagar, sentar, respirar.",
    imagem: recuperacao,
    alt: "Mulher caminhando devagar na trilha com as mãos nos bolsos, vestindo jogger pedra e manga longa bone",
  },
];

export default async function ColecoesPage() {
  const produtos = await getProducts(50);

  return (
    <main id="conteudo" className="px-4 pb-24 pt-12 md:px-8 md:pt-20">
      <header className="mb-12 md:mb-20">
        <p className="font-mono text-label uppercase tracking-widest text-muted">
          ( Coleções )
        </p>
        <h1 className="mt-3 font-display text-h1 leading-[0.9] tracking-tight">
          Três formas de <em className="font-serif font-normal">respirar</em>
        </h1>
        <p className="mt-6 max-w-xl text-body text-ink/80">
          Cada coleção nasce de um movimento: o que você faz e o intervalo que
          vem depois.
        </p>
      </header>

      <ol className="space-y-16 md:space-y-28">
        {COLECOES.map((c, i) => {
          const pecas = produtos.filter((p) => p.productType === c.tipo);
          const href = `/loja?categoria=${c.slug}`;

          return (
            <li key={c.slug}>
              <article className="grid gap-6 md:grid-cols-2 md:items-center md:gap-16">
                {/* A foto também é clicável, mas fica fora do teclado e do leitor de tela:
                    o link de texto abaixo já cumpre esse papel */}
                <Link
                  href={href}
                  tabIndex={-1}
                  aria-hidden
                  className={`group relative block aspect-[4/5] overflow-hidden bg-ink/[0.06] ${
                    i % 2 === 1 ? "md:order-2" : ""
                  }`}
                >
                  <Image
                    src={c.imagem}
                    alt={c.alt}
                    fill
                    sizes="(min-width: 768px) 50vw, 100vw"
                    className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03] motion-reduce:transition-none"
                  />
                </Link>

                <div>
                  <p className="font-mono text-label tracking-widest text-muted">
                    0{i + 1} / 0{COLECOES.length}
                  </p>
                  <h2 className="mt-3 font-display text-h1 leading-[0.9] tracking-tight">
                    {c.titulo}
                  </h2>
                  <p className="mt-5 max-w-sm text-body text-ink/80">
                    {c.frase}
                  </p>

                  <p className="mt-6 font-mono text-label uppercase tracking-widest text-muted">
                    {pecas.length} {pecas.length === 1 ? "peça" : "peças"}
                  </p>
                  {pecas.length > 0 && (
                    <p className="mt-2 max-w-sm font-mono text-label uppercase tracking-widest text-muted">
                      {pecas
                        .slice(0, 4)
                        .map((p) => p.title)
                        .join(" · ")}
                    </p>
                  )}

                  <Link
                    href={href}
                    className="mt-8 inline-flex min-h-12 items-center rounded-full bg-ink px-6 font-mono text-label uppercase tracking-widest text-bone hover:bg-ink/90"
                  >
                    Ver coleção {c.titulo.toLowerCase()} →
                  </Link>
                </div>
              </article>
            </li>
          );
        })}
      </ol>
    </main>
  );
}
