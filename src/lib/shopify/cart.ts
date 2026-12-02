import "server-only";
import { shopifyFetch } from "./client";

type Money = { amount: string; currencyCode: string };

export type CartLine = {
  id: string;
  quantity: number;
  cost: { totalAmount: Money };
  merchandise: {
    id: string;
    title: string;
    selectedOptions: { name: string; value: string }[];
    image: {
      url: string;
      altText: string | null;
      width: number;
      height: number;
    } | null;
    product: { handle: string; title: string };
  };
};

export type Cart = {
  id: string;
  checkoutUrl: string;
  totalQuantity: number;
  cost: { subtotalAmount: Money };
  lines: CartLine[];
};

type RawCart = Omit<Cart, "lines"> & { lines: { nodes: CartLine[] } };
type UserError = { field: string[] | null; message: string };
type MutationResult = { cart: RawCart | null; userErrors: UserError[] };

type LineInput = { merchandiseId: string; quantity: number };
type LineUpdate = { id: string; quantity: number };

// Os mesmos campos em todas as consultas
const CART_FIELDS = `#graphql
  fragment CartFields on Cart {
    id
    checkoutUrl
    totalQuantity
    cost {
      subtotalAmount {
        amount
        currencyCode
      }
    }
    lines(first: 50) {
      nodes {
        id
        quantity
        cost {
          totalAmount {
            amount
            currencyCode
          }
        }
        merchandise {
          ... on ProductVariant {
            id
            title
            selectedOptions {
              name
              value
            }
            image {
              url
              altText
              width
              height
            }
            product {
              handle
              title
            }
          }
        }
      }
    }
  }
`;

const CART_QUERY = `#graphql
  ${CART_FIELDS}
  query Cart($id: ID!) {
    cart(id: $id) {
      ...CartFields
    }
  }
`;

const CART_CREATE = `#graphql
  ${CART_FIELDS}
  mutation CartCreate($lines: [CartLineInput!]!) {
    cartCreate(input: { lines: $lines }) {
      cart {
        ...CartFields
      }
      userErrors {
        field
        message
      }
    }
  }
`;

const CART_LINES_ADD = `#graphql
  ${CART_FIELDS}
  mutation CartLinesAdd($cartId: ID!, $lines: [CartLineInput!]!) {
    cartLinesAdd(cartId: $cartId, lines: $lines) {
      cart {
        ...CartFields
      }
      userErrors {
        field
        message
      }
    }
  }
`;

const CART_LINES_UPDATE = `#graphql
  ${CART_FIELDS}
  mutation CartLinesUpdate($cartId: ID!, $lines: [CartLineUpdateInput!]!) {
    cartLinesUpdate(cartId: $cartId, lines: $lines) {
      cart {
        ...CartFields
      }
      userErrors {
        field
        message
      }
    }
  }
`;

const CART_LINES_REMOVE = `#graphql
  ${CART_FIELDS}
  mutation CartLinesRemove($cartId: ID!, $lineIds: [ID!]!) {
    cartLinesRemove(cartId: $cartId, lineIds: $lineIds) {
      cart {
        ...CartFields
      }
      userErrors {
        field
        message
      }
    }
  }
`;

// A Shopify devolve as linhas dentro de "nodes"; aqui a gente achata
const normalize = (cart: RawCart): Cart => ({
  ...cart,
  lines: cart.lines.nodes,
});

// Executa uma mutação e trata erros de validação da Shopify
async function mutate(
  query: string,
  variables: Record<string, unknown>,
  field: string,
): Promise<Cart> {
  const data = await shopifyFetch<Record<string, MutationResult>>({
    query,
    variables,
    noStore: true,
  });
  const result = data[field];

  if (result.userErrors.length > 0) {
    throw new Error(result.userErrors.map((e) => e.message).join("; "));
  }
  if (!result.cart) {
    throw new Error("A Shopify não devolveu o carrinho");
  }
  return normalize(result.cart);
}

export async function getCart(id: string): Promise<Cart | null> {
  const data = await shopifyFetch<{ cart: RawCart | null }>({
    query: CART_QUERY,
    variables: { id },
    noStore: true,
  });
  return data.cart ? normalize(data.cart) : null;
}

export const createCart = (lines: LineInput[]) =>
  mutate(CART_CREATE, { lines }, "cartCreate");

export const addCartLines = (cartId: string, lines: LineInput[]) =>
  mutate(CART_LINES_ADD, { cartId, lines }, "cartLinesAdd");

export const updateCartLines = (cartId: string, lines: LineUpdate[]) =>
  mutate(CART_LINES_UPDATE, { cartId, lines }, "cartLinesUpdate");

export const removeCartLines = (cartId: string, lineIds: string[]) =>
  mutate(CART_LINES_REMOVE, { cartId, lineIds }, "cartLinesRemove");
