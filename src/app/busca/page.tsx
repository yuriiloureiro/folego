import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import { ProductCard } from "@/components/product/ProductCard";
import { getProducts, type ProductSummary } from "@/lib/shopify/products";

export const metadata: Metadata = {
  title: "Busca",
  description: "Procure peças da Fôlego pelo nome ou pela categoria.",
  // Páginas de resultado de busca não devem ir para o Google
  robots: { index: false, follow: true },
};

type Props = {
  searchParams: Promise<{ q?: string | string[] }>;
};

const SUGESTOES = ["Corta-vento", "Legging", "Boné", "Moletom", "Pochete"];

// Tira acentos e deixa tudo minúsculo: "Boné" vira "bone"
const normalizar = (s: string) =>
  s
    .normalize("NFD")
    .replace(/\p{Diacritic}/gu, "")
    .toLowerCase();

function buscar(produtos: ProductSummary[], termo: string) {
  const palavras = normalizar(termo).split(/\s+/).filter(Boolean);
  if (palavras.length === 0) return [];
  return produtos.filter((p) => {
    const texto = normalizar(`${p.title} ${p.productType} ${p.handle}`);
    return palavras.every((palavra) => texto.includes(palavra));
  });
}

function FormularioBusca({ termo }: { termo: string }) {
  return (
    <form
      action="/busca"
      role="search"
      className="flex flex-col gap-4 sm:flex-row sm:items-end"
    >
      <div className="flex-1">
        <label
          htmlFor="busca-campo"
          className="font-mono text-label uppercase tracking-widest text-muted"
        >
          Nome ou categoria
        </label>
        <input
          id="busca-campo"
          type="search"
          name="q"
          defaultValue={termo}
          maxLength={60}
          autoComplete="off"
          placeholder="Ex.: legging, boné, treino"
          className="mt-2 block min-h-12 w-full rounded-none border-0 border-b border-ink/40 bg-transparent font-display text-[length:clamp(1.5rem,4vw,2.5rem)] tracking-tight placeholder:text-ink/30"
        />
      </div>
      <button
        type="submit"
        className="inline-flex min-h-12 items-center justify-center rounded-full bg-ink px-8 font-mono text-label uppercase tracking-widest text-bone hover:bg-ink/90"
      >
        Buscar
      </button>
    </form>
  );
}

// Parte que depende do endereço (?q=...): fica dentro do Suspense
async function ConteudoBusca({ searchParams }: Props) {
  const { q } = await searchParams;
  // Limita o tamanho: o texto vem do endereço e nunca é usado como HTML
  const termo = (Array.isArray(q) ? q[0] : (q ?? "")).trim().slice(0, 60);

  const todos = await getProducts(50);
  const resultados = buscar(todos, termo);

  return (
    <>
      <FormularioBusca termo={termo} />

      {termo === "" ? (
        <section aria-labelledby="sugestoes-titulo" className="mt-12">
          <h2
            id="sugestoes-titulo"
            className="font-mono text-label uppercase tracking-widest text-muted"
          >
            Sugestões
          </h2>
          <ul className="mt-4 flex flex-wrap gap-2">
            {SUGESTOES.map((s) => (
              <li key={s}>
                <Link
                  href={`/busca?q=${encodeURIComponent(s)}`}
                  className="inline-flex min-h-11 items-center rounded-full border border-ink/30 px-5 font-mono text-label uppercase tracking-widest hover:border-ink"
                >
                  {s}
                </Link>
              </li>
            ))}
          </ul>
          <p className="mt-8 text-body text-ink/80">
            Ou veja{" "}
            <Link
              href="/loja"
              className="underline underline-offset-4 hover:no-underline"
            >
              todas as peças
            </Link>{" "}
            e as{" "}
            <Link
              href="/colecoes"
              className="underline underline-offset-4 hover:no-underline"
            >
              coleções
            </Link>
            .
          </p>
        </section>
      ) : (
        <section aria-label="Resultados" className="mt-12">
          <p
            aria-live="polite"
            className="mb-6 font-mono text-label uppercase tracking-widest text-muted"
          >
            {resultados.length} {resultados.length === 1 ? "peça" : "peças"}{" "}
            para “{termo}”
          </p>

          {resultados.length > 0 ? (
            <ul className="grid grid-cols-2 gap-x-4 gap-y-10 md:grid-cols-3 lg:grid-cols-4">
              {resultados.map((product) => (
                <li key={product.id}>
                  <ProductCard
                    product={product}
                    index={todos.findIndex((p) => p.id === product.id)}
                    sizes="(min-width: 1024px) 25vw, (min-width: 768px) 33vw, 50vw"
                  />
                </li>
              ))}
            </ul>
          ) : (
            <div>
              <p className="max-w-md text-body text-ink/80">
                Não encontramos nada com esse nome. Tente uma palavra mais curta
                ou explore por categoria.
              </p>
              <p className="mt-4">
                <Link
                  href="/colecoes"
                  className="inline-flex min-h-11 items-center font-mono text-label uppercase tracking-widest underline underline-offset-4 hover:no-underline"
                >
                  Ver as coleções →
                </Link>
              </p>
            </div>
          )}
        </section>
      )}
    </>
  );
}

export default function BuscaPage({ searchParams }: Props) {
  return (
    <main id="conteudo" className="px-4 pb-24 pt-12 md:px-8 md:pt-20">
      <header className="mb-10">
        <p className="font-mono text-label uppercase tracking-widest text-muted">
          ( Busca )
        </p>
        <h1 className="mt-3 font-display text-h1 leading-[0.9] tracking-tight">
          O que você <em className="font-serif font-normal">procura</em>?
        </h1>
      </header>

      {/* Enquanto o endereço é lido, aparece o formulário vazio: sem pulo de layout */}
      <Suspense fallback={<FormularioBusca termo="" />}>
        <ConteudoBusca searchParams={searchParams} />
      </Suspense>
    </main>
  );
}
