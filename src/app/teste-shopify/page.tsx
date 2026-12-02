import { getProducts } from "@/lib/shopify/products";

// Página de teste: fora do Google
export const metadata = { robots: { index: false } };

export default async function TesteShopify() {
  const products = await getProducts(20);

  return (
    <main id="conteudo" className="mx-auto max-w-3xl px-6 py-16">
      <h1 className="font-display text-h2 tracking-tight">Teste da Shopify</h1>
      <p className="mt-2 text-muted">{products.length} produtos encontrados</p>

      <ul className="mt-8 divide-y divide-ink/10">
        {products.map((p) => {
          const { amount, currencyCode } = p.priceRange.minVariantPrice;
          const price = new Intl.NumberFormat("pt-BR", {
            style: "currency",
            currency: currencyCode,
          }).format(Number(amount));

          return (
            <li key={p.id} className="flex items-baseline justify-between py-3">
              <span>
                {p.title}{" "}
                <span className="font-mono text-label uppercase text-muted">
                  {p.productType}
                </span>
              </span>
              <span className="font-mono text-label">
                {price} {p.availableForSale ? "" : "· esgotado"}
              </span>
            </li>
          );
        })}
      </ul>
    </main>
  );
}
