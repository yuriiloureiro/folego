import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import { ProductCard } from "@/components/product/ProductCard";
import { getProducts, type ProductSummary } from "@/lib/shopify/products";

export const metadata: Metadata = {
  title: "Loja",
  description: "Todas as peças Fôlego: corrida, treino e recuperação.",
};

const categories = [
  { slug: "todos", label: "Todos", type: null },
  { slug: "corrida", label: "Corrida", type: "Corrida" },
  { slug: "treino", label: "Treino", type: "Treino" },
  { slug: "recuperacao", label: "Recuperação", type: "Recuperação" },
] as const;

const sorts = [
  { slug: "nome", label: "Nome" },
  { slug: "menor-preco", label: "Menor preço" },
  { slug: "maior-preco", label: "Maior preço" },
] as const;

// No Next 16, searchParams chega como uma Promise
type Props = {
  searchParams: Promise<{ categoria?: string; ordem?: string }>;
};

const priceOf = (p: ProductSummary) =>
  Number(p.priceRange.minVariantPrice.amount);

function sortProducts(products: ProductSummary[], order: string) {
  const list = [...products];
  if (order === "menor-preco") list.sort((a, b) => priceOf(a) - priceOf(b));
  if (order === "maior-preco") list.sort((a, b) => priceOf(b) - priceOf(a));
  return list; // "nome" mantém a ordem alfabética que vem da Shopify
}

// Monta o endereço mantendo categoria e ordem; omite o que é padrão
function buildHref(categoria: string, ordem: string) {
  const params = new URLSearchParams();
  if (categoria !== "todos") params.set("categoria", categoria);
  if (ordem !== "nome") params.set("ordem", ordem);
  const query = params.toString();
  return query ? `/loja?${query}` : "/loja";
}

// Parte que depende do endereço (?categoria=...&ordem=...): fica dentro do Suspense
async function LojaConteudo({ searchParams }: Props) {
  const { categoria = "todos", ordem = "nome" } = await searchParams;

  const activeCategory =
    categories.find((c) => c.slug === categoria) ?? categories[0];
  const activeSort = sorts.find((s) => s.slug === ordem) ?? sorts[0];

  const all = await getProducts(50);
  const filtered = activeCategory.type
    ? all.filter((p) => p.productType === activeCategory.type)
    : all;
  const products = sortProducts(filtered, activeSort.slug);

  const pillClass =
    "inline-flex min-h-11 items-center whitespace-nowrap rounded-full border px-5 font-mono text-label uppercase tracking-widest transition-colors";

  return (
    <>
      <div className="mb-10 flex flex-col gap-6 border-y border-ink/10 py-4 md:flex-row md:items-center md:justify-between">
        <nav aria-label="Categorias">
          <ul className="-mx-4 flex gap-2 overflow-x-auto px-4 [scrollbar-width:none] md:mx-0 md:px-0 [&::-webkit-scrollbar]:hidden">
            {categories.map((c) => {
              const active = c.slug === activeCategory.slug;
              return (
                <li key={c.slug}>
                  <Link
                    href={buildHref(c.slug, activeSort.slug)}
                    scroll={false}
                    aria-current={active ? "page" : undefined}
                    className={`${pillClass} ${
                      active
                        ? "border-ink bg-ink text-bone"
                        : "border-ink/30 hover:border-ink"
                    }`}
                  >
                    {c.label}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>

        <nav
          aria-label="Ordenar"
          className="flex flex-wrap items-center gap-x-4"
        >
          <span className="font-mono text-label uppercase tracking-widest text-muted">
            Ordenar
          </span>
          <ul className="flex gap-4">
            {sorts.map((s) => {
              const active = s.slug === activeSort.slug;
              return (
                <li key={s.slug}>
                  <Link
                    href={buildHref(activeCategory.slug, s.slug)}
                    scroll={false}
                    aria-current={active ? "page" : undefined}
                    className={`inline-flex min-h-11 items-center font-mono text-label uppercase tracking-widest underline-offset-4 ${
                      active ? "underline" : "hover:underline"
                    }`}
                  >
                    {s.label}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>
      </div>

      <p
        aria-live="polite"
        className="mb-6 font-mono text-label uppercase tracking-widest text-muted"
      >
        {products.length} {products.length === 1 ? "peça" : "peças"}
      </p>

      {products.length > 0 ? (
        <ul className="grid grid-cols-2 gap-x-4 gap-y-10 md:grid-cols-3 lg:grid-cols-4">
          {products.map((product, i) => (
            <li key={product.id}>
              <ProductCard
                product={product}
                index={all.findIndex((p) => p.id === product.id)}
                sizes="(min-width: 1024px) 25vw, (min-width: 768px) 33vw, 50vw"
                // As 4 primeiras ficam na primeira dobra: carregam com prioridade
                priority={i < 2}
                // A página só tem o h1; os cards são títulos de nível 2
                headingLevel="h2"
              />
            </li>
          ))}
        </ul>
      ) : (
        <p className="text-body text-muted">
          Nenhuma peça encontrada nesta categoria.
        </p>
      )}
    </>
  );
}

// Esqueleto com a mesma estrutura da lista: a página não "pula" quando os dados chegam
function LojaEsqueleto() {
  return (
    <div aria-busy="true">
      <p role="status" className="sr-only">
        Carregando peças…
      </p>
      <div aria-hidden className="mb-10 h-[9.25rem] md:h-[4.875rem]" />
      <div aria-hidden className="mb-6 h-4" />
      <ul
        aria-hidden
        className="grid grid-cols-2 gap-x-4 gap-y-10 md:grid-cols-3 lg:grid-cols-4"
      >
        {Array.from({ length: 8 }, (_, i) => (
          <li key={i}>
            <div className="aspect-[4/5] bg-ink/[0.06]" />
            <div className="mt-3 h-20" />
          </li>
        ))}
      </ul>
    </div>
  );
}

export default function LojaPage({ searchParams }: Props) {
  return (
    <main id="conteudo" className="px-4 pb-24 pt-12 md:px-8 md:pt-20">
      <header className="mb-10">
        <p className="font-mono text-label uppercase tracking-widest text-muted">
          ( Loja )
        </p>
        <h1 className="mt-3 font-display text-h1 leading-[0.9] tracking-tight">
          Todas as <em className="font-serif font-normal">peças</em>
        </h1>
      </header>

      <Suspense fallback={<LojaEsqueleto />}>
        <LojaConteudo searchParams={searchParams} />
      </Suspense>
    </main>
  );
}
