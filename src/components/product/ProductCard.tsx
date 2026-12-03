// src/components/product/ProductCard.tsx
import Image from "next/image";
import Link from "next/link";
import { formatPrice } from "@/lib/format";
import type { ProductSummary } from "@/lib/shopify/products";

type Props = {
  product: ProductSummary;
  index: number;
  sizes?: string;
  /** Imagens da primeira dobra: carregam logo, sem lazy (melhora o LCP) */
  priority?: boolean;
  /** Nível do título: h2 quando a página não tem h2 antes (ex.: /loja); h3 nas seções da home */
  headingLevel?: "h2" | "h3";
};

export function ProductCard({
  product,
  index,
  sizes = "(min-width: 1024px) 22vw, (min-width: 768px) 28vw, 72vw",
  priority = false,
  headingLevel = "h3",
}: Props) {
  const { amount, currencyCode } = product.priceRange.minVariantPrice;
  const compareAmount = product.compareAtPriceRange.minVariantPrice.amount;
  const onSale = Number(compareAmount) > Number(amount);
  const number = String(index + 1).padStart(2, "0");
  const Heading = headingLevel;

  const badgeClass =
    "absolute left-3 top-3 px-2 py-1 font-mono text-label uppercase tracking-widest";

  return (
    <Link href={`/produto/${product.handle}`} className="group block">
      {/* O cinza só aparece quando o produto ainda não tem foto */}
      <div
        className={`relative aspect-[4/5] overflow-hidden ${
          product.featuredImage ? "" : "bg-ink/[0.06]"
        }`}
      >
        {product.featuredImage ? (
          <Image
            src={product.featuredImage.url}
            alt={product.featuredImage.altText ?? product.title}
            fill
            sizes={sizes}
            // preload: baixa a imagem com prioridade alta e sem lazy loading
            preload={priority}
            fetchPriority={priority ? "high" : undefined}
            // contain: a peça aparece inteira, sem cortar mangas e laterais
            className="object-contain transition-transform duration-500 group-hover:scale-[1.03]"
          />
        ) : (
          // Espaço reservado enquanto o produto não tem foto
          <span
            aria-hidden
            className="absolute inset-0 grid place-items-center font-display text-[8rem] font-light text-ink/10"
          >
            {number}
          </span>
        )}

        {!product.availableForSale ? (
          <span className={`${badgeClass} bg-bone text-ink`}>Esgotado</span>
        ) : onSale ? (
          <span className={`${badgeClass} bg-signal text-ink`}>Oferta</span>
        ) : null}
      </div>

      <div className="mt-3 flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between sm:gap-4">
        <Heading className="font-display text-xl tracking-tight">
          {product.title}
        </Heading>
        <p className="shrink-0 font-mono text-label">
          {onSale ? (
            <>
              <s className="mr-2 text-muted">
                <span className="sr-only">Preço original </span>
                {formatPrice(compareAmount, currencyCode)}
              </s>
              <span className="sr-only">Preço atual </span>
            </>
          ) : null}
          {formatPrice(amount, currencyCode)}
        </p>
      </div>

      <p className="mt-1 font-mono text-label uppercase tracking-widest text-muted">
        Nº {number} · {product.productType}
      </p>
    </Link>
  );
}
