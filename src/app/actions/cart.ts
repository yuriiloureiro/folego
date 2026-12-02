"use server";

import { cookies } from "next/headers";
import {
  addCartLines,
  createCart,
  getCart,
  removeCartLines,
  updateCartLines,
  type Cart,
} from "@/lib/shopify/cart";

const CART_COOKIE = "folego_cart";
const MAX_QUANTITY = 10;
const VARIANT_ID = /^gid:\/\/shopify\/ProductVariant\/\d+$/;

// Tudo o que chega do navegador é validado: ele pode ser adulterado
const isLineId = (id: unknown): id is string =>
  typeof id === "string" &&
  id.startsWith("gid://shopify/CartLine/") &&
  id.length < 200;

async function readCartId(): Promise<string | null> {
  const value = (await cookies()).get(CART_COOKIE)?.value;
  return value && value.startsWith("gid://shopify/Cart/") ? value : null;
}

async function saveCartId(id: string) {
  (await cookies()).set(CART_COOKIE, id, {
    httpOnly: true, // o JavaScript do navegador não consegue ler
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: 60 * 60 * 24 * 30, // 30 dias
  });
}

export async function getCartAction(): Promise<Cart | null> {
  const id = await readCartId();
  return id ? getCart(id) : null;
}

export async function addToCartAction(variantId: string): Promise<Cart> {
  if (typeof variantId !== "string" || !VARIANT_ID.test(variantId)) {
    throw new Error("Variante inválida");
  }

  const lines = [{ merchandiseId: variantId, quantity: 1 }];
  const id = await readCartId();
  const existing = id ? await getCart(id) : null; // o carrinho pode ter expirado

  if (existing) {
    return addCartLines(existing.id, lines);
  }

  const cart = await createCart(lines);
  await saveCartId(cart.id);
  return cart;
}

export async function updateCartLineAction(
  lineId: string,
  quantity: number,
): Promise<Cart | null> {
  if (!isLineId(lineId)) throw new Error("Item inválido");
  if (!Number.isInteger(quantity) || quantity < 0 || quantity > MAX_QUANTITY) {
    throw new Error("Quantidade inválida");
  }

  const id = await readCartId();
  if (!id) return null;

  return quantity === 0
    ? removeCartLines(id, [lineId])
    : updateCartLines(id, [{ id: lineId, quantity }]);
}

export async function removeCartLineAction(
  lineId: string,
): Promise<Cart | null> {
  if (!isLineId(lineId)) throw new Error("Item inválido");

  const id = await readCartId();
  if (!id) return null;

  return removeCartLines(id, [lineId]);
}
