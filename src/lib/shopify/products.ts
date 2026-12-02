import { shopifyFetch } from "./client";

export type ProductSummary = {
  id: string;
  handle: string;
  title: string;
  productType: string;
  availableForSale: boolean;
  priceRange: {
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
        priceRange {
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
