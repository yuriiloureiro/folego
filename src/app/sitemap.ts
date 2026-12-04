import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/site";
import { getProducts } from "@/lib/shopify/products";

const ROTAS = [
  "",
  "/loja",
  "/colecoes",
  "/marca",
  "/ajuda",
  "/privacidade",
  "/termos",
];

// As páginas de produto entram sozinhas, direto da Shopify
export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const produtos = await getProducts(50);
  return [
    ...ROTAS.map((rota) => ({ url: `${SITE_URL}${rota}` })),
    ...produtos.map((p) => ({ url: `${SITE_URL}/produto/${p.handle}` })),
  ];
}
