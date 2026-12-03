import Link from "next/link";
import { ProductCard } from "@/components/product/ProductCard";
import { Rail } from "@/components/ui/Rail";
import { getProducts } from "@/lib/shopify/products";

export async function NewArrivals() {
  const products = await getProducts(12);

  return (
    <section
      aria-labelledby="novidades-title"
      className="pb-12 pt-16 md:pb-16 md:pt-24"
    >
      <div className="mb-10 flex items-end justify-between gap-6 px-4 md:px-8">
        <div>
          <p className="font-mono text-label uppercase tracking-widest text-muted">
            ( Novidades )
          </p>
          <h2
            id="novidades-title"
            className="mt-3 font-display text-h1 leading-[0.9] tracking-tight"
          >
            Acabou de <em className="font-serif font-normal">chegar</em>
          </h2>
        </div>
        <Link
          href="/loja"
          className="inline-flex min-h-11 shrink-0 items-center font-mono text-label uppercase tracking-widest underline-offset-4 hover:underline"
        >
          Ver tudo →
        </Link>
      </div>

      <Rail label="Produtos novos">
        {products.map((product, i) => (
          <li
            key={product.id}
            className="w-[72vw] shrink-0 snap-start sm:w-[44vw] md:w-[28vw] lg:w-[22vw]"
          >
            <ProductCard product={product} index={i} />
          </li>
        ))}
      </Rail>
    </section>
  );
}
