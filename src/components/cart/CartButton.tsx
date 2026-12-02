"use client";

import { useCart } from "./CartProvider";

export function CartButton() {
  const { cart, open } = useCart();
  const count = cart?.totalQuantity ?? 0;

  return (
    <button
      type="button"
      onClick={open}
      aria-label={`Abrir carrinho, ${count} ${count === 1 ? "item" : "itens"}`}
      className="inline-flex min-h-11 min-w-11 items-center justify-end font-mono text-label uppercase tracking-widest"
    >
      Carrinho ({count})
    </button>
  );
}
