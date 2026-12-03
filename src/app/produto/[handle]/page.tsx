import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ProductForm } from "@/components/product/ProductForm";
import { ProductGallery } from "@/components/product/ProductGallery";
import { JsonLd } from "@/components/seo/JsonLd";
import { formatPrice } from "@/lib/format";
import { getProduct, getProducts } from "@/lib/shopify/products";
import { SITE_NAME, SITE_URL } from "@/lib/site";

type Props = { params: Promise<{ handle: string }> };

// Gera as páginas dos produtos já no build: carregam instantaneamente
export async function generateStaticParams() {
  const products = await getProducts(50);
  return products.map((p) => ({ handle: p.handle }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { handle } = await params;
  const product = await getProduct(handle);
  if (!product) return {};

  const image = product.featuredImage;

  return {
    title: product.title,
    description: product.seo.description ?? product.description.slice(0, 155),
    alternates: { canonical: `/produto/${handle}` },
    openGraph: {
      type: "website",
      locale: "pt_BR",
      siteName: SITE_NAME,
      url: `/produto/${handle}`,
      images: image
        ? [
            {
              url: image.url,
              width: image.width,
              height: image.height,
              alt: image.altText ?? product.title,
            },
          ]
        : undefined,
    },
    // A foto do produto é quadrada, então o cartão "summary" fica melhor que o largo
    twitter: { card: "summary", images: image ? [image.url] : undefined },
  };
}

const infoBlocks = [
  {
    title: "Envio e devolução",
    text: "Informações de envio e troca de exemplo. Em uma loja real, prazos e política de devolução apareceriam aqui.",
  },
  {
    title: "Cuidados com a peça",
    text: "Lave a 30 °C, do avesso. Não use amaciante. Seque à sombra.",
  },
  {
    title: "Sobre este projeto",
    text: "Fôlego é uma marca fictícia, criada como projeto de portfólio. Nenhum pedido é processado de verdade.",
  },
];

export default async function ProductPage({ params }: Props) {
  const { handle } = await params;
  const [product, all] = await Promise.all([
    getProduct(handle),
    getProducts(50),
  ]);
  if (!product) notFound();

  const number = String(all.findIndex((p) => p.id === product.id) + 1).padStart(
    2,
    "0",
  );
  const { amount, currencyCode } = product.priceRange.minVariantPrice;
  const compareAmount = product.compareAtPriceRange.minVariantPrice.amount;
  const onSale = Number(compareAmount) > Number(amount);

  // "Recuperação" vira "recuperacao", o mesmo endereço usado nos filtros da loja
  const categorySlug = product.productType
    .normalize("NFD")
    .replace(/\p{Diacritic}/gu, "")
    .toLowerCase();

  // Dados estruturados para o Google entender o produto e o caminho até ele
  const url = `${SITE_URL}/produto/${product.handle}`;
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Product",
        "@id": `${url}#produto`,
        name: product.title,
        description: product.description,
        url,
        category: product.productType,
        brand: { "@type": "Brand", name: SITE_NAME },
        image: product.images.map((image) => image.url),
        offers: {
          "@type": "Offer",
          url,
          priceCurrency: currencyCode,
          price: amount,
          itemCondition: "https://schema.org/NewCondition",
          availability: product.availableForSale
            ? "https://schema.org/InStock"
            : "https://schema.org/OutOfStock",
        },
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          {
            "@type": "ListItem",
            position: 1,
            name: "Loja",
            item: `${SITE_URL}/loja`,
          },
          {
            "@type": "ListItem",
            position: 2,
            name: product.productType,
            item: `${SITE_URL}/loja?categoria=${categorySlug}`,
          },
          { "@type": "ListItem", position: 3, name: product.title },
        ],
      },
    ],
  };

  return (
    <main id="conteudo" className="px-4 pb-24 pt-6 md:px-8 md:pt-10">
      <nav
        aria-label="Você está em"
        className="mb-6 font-mono text-label uppercase tracking-widest text-muted"
      >
        <ol className="flex flex-wrap items-center gap-2">
          <li>
            <Link href="/loja" className="underline-offset-4 hover:underline">
              Loja
            </Link>
          </li>
          <li aria-hidden>/</li>
          <li>
            <Link
              href={`/loja?categoria=${categorySlug}`}
              className="underline-offset-4 hover:underline"
            >
              {product.productType}
            </Link>
          </li>
          <li aria-hidden>/</li>
          <li aria-current="page">{product.title}</li>
        </ol>
      </nav>

      <div className="grid gap-10 lg:grid-cols-[minmax(0,1.3fr)_minmax(0,1fr)] lg:gap-16">
        <ProductGallery
          images={product.images}
          title={product.title}
          number={number}
        />

        <div className="lg:sticky lg:top-24 lg:self-start">
          <p className="font-mono text-label uppercase tracking-widest text-muted">
            Nº {number} · {product.productType}
          </p>
          <h1 className="mt-3 font-display text-h1 leading-[0.9] tracking-tight">
            {product.title}
          </h1>

          <p className="mt-4 font-mono text-lg">
            {onSale ? (
              <>
                <s className="mr-3 text-muted">
                  <span className="sr-only">Preço original </span>
                  {formatPrice(compareAmount, currencyCode)}
                </s>
                <span className="sr-only">Preço atual </span>
              </>
            ) : null}
            {formatPrice(amount, currencyCode)}
          </p>

          {/* HTML escrito no painel da Shopify (fonte confiável) */}
          <div
            className="mt-6 max-w-prose text-body text-muted [&_li]:mt-1 [&_ul]:mt-4 [&_ul]:list-disc [&_ul]:pl-5"
            dangerouslySetInnerHTML={{ __html: product.descriptionHtml }}
          />

          <div className="mt-8">
            <ProductForm product={product} />
          </div>

          <div className="mt-10 border-t border-ink/10">
            {infoBlocks.map((block) => (
              <details
                key={block.title}
                className="group border-b border-ink/10 py-2"
              >
                <summary className="flex min-h-11 cursor-pointer list-none items-center justify-between font-mono text-label uppercase tracking-widest [&::-webkit-details-marker]:hidden">
                  {block.title}
                  <span
                    aria-hidden
                    className="text-xl transition-transform group-open:rotate-45"
                  >
                    +
                  </span>
                </summary>
                <p className="pb-3 pt-1 text-muted">{block.text}</p>
              </details>
            ))}
          </div>
        </div>
      </div>

      <JsonLd data={jsonLd} />
    </main>
  );
}
