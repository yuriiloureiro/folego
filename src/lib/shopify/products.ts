import { shopifyFetch } from "./client";
import { cache } from "react";

export type ProductSummary = {
  id: string;
  handle: string;
  title: string;
  productType: string;
  availableForSale: boolean;
  featuredImage: {
    url: string;
    altText: string | null;
    width: number;
    height: number;
  } | null;
  priceRange: {
    minVariantPrice: { amount: string; currencyCode: string };
  };
  compareAtPriceRange: {
    minVariantPrice: { amount: string; currencyCode: string };
  };
};

const PRODUCTS_QUERY = `#graphql
  query Products($first: Int!) {
    products(first: $first, sortKey: TITLE) {
      nodes {
        id
        handle
        title
        productType
        availableForSale
        featuredImage {
          url
          altText
          width
          height
        }
        priceRange {
          minVariantPrice {
            amount
            currencyCode
          }
        }
        compareAtPriceRange {
          minVariantPrice {
            amount
            currencyCode
          }
        }
      }
    }
  }
`;

export async function getProducts(first = 12): Promise<ProductSummary[]> {
  const data = await shopifyFetch<{ products: { nodes: ProductSummary[] } }>({
    query: PRODUCTS_QUERY,
    variables: { first },
  });
  return data.products.nodes;
}

type Money = { amount: string; currencyCode: string };

export type ProductImage = {
  url: string;
  altText: string | null;
  width: number;
  height: number;
};

export type ProductVariant = {
  id: string;
  title: string;
  availableForSale: boolean;
  selectedOptions: { name: string; value: string }[];
  price: Money;
  compareAtPrice: Money | null;
};

export type ProductDetail = {
  id: string;
  handle: string;
  title: string;
  description: string;
  descriptionHtml: string;
  productType: string;
  tags: string[];
  availableForSale: boolean;
  seo: { title: string | null; description: string | null };
  featuredImage: ProductImage | null;
  images: ProductImage[];
  options: { name: string; values: string[] }[];
  priceRange: { minVariantPrice: Money };
  compareAtPriceRange: { minVariantPrice: Money };
  variants: ProductVariant[];
};

// A Shopify devolve listas dentro de "nodes"; aqui a gente achata
type RawProduct = Omit<ProductDetail, "images" | "variants"> & {
  images: { nodes: ProductImage[] };
  variants: { nodes: ProductVariant[] };
};

const PRODUCT_QUERY = `#graphql
  query Product($handle: String!) {
    product(handle: $handle) {
      id
      handle
      title
      description
      descriptionHtml
      productType
      tags
      availableForSale
      seo {
        title
        description
      }
      featuredImage {
        url
        altText
        width
        height
      }
      images(first: 10) {
        nodes {
          url
          altText
          width
          height
        }
      }
      options {
        name
        values
      }
      priceRange {
        minVariantPrice {
          amount
          currencyCode
        }
      }
      compareAtPriceRange {
        minVariantPrice {
          amount
          currencyCode
        }
      }
      variants(first: 50) {
        nodes {
          id
          title
          availableForSale
          selectedOptions {
            name
            value
          }
          price {
            amount
            currencyCode
          }
          compareAtPrice {
            amount
            currencyCode
          }
        }
      }
    }
  }
`;

// cache(): o título da página e o corpo pedem o mesmo produto; só uma ida à Shopify
export const getProduct = cache(
  async (handle: string): Promise<ProductDetail | null> => {
    const data = await shopifyFetch<{ product: RawProduct | null }>({
      query: PRODUCT_QUERY,
      variables: { handle },
    });
    if (!data.product) return null;

    const { images, variants, ...rest } = data.product;
    return { ...rest, images: images.nodes, variants: variants.nodes };
  },
);
