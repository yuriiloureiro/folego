"use client";

import {
  createContext,
  useContext,
  useEffect,
  useState,
  useTransition,
} from "react";
import {
  addToCartAction,
  getCartAction,
  removeCartLineAction,
  updateCartLineAction,
} from "@/app/actions/cart";
import type { Cart } from "@/lib/shopify/cart";

type CartContextValue = {
  cart: Cart | null;
  isOpen: boolean;
  isPending: boolean;
  error: string | null;
  open: () => void;
  close: () => void;
  addItem: (variantId: string) => void;
  updateItem: (lineId: string, quantity: number) => void;
  removeItem: (lineId: string) => void;
};

const CartContext = createContext<CartContextValue | null>(null);

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [cart, setCart] = useState<Cart | null>(null);
  const [isOpen, setIsOpen] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [isPending, startTransition] = useTransition();

  // Carrega o carrinho guardado no cookie quando a página abre
  useEffect(() => {
    getCartAction()
      .then(setCart)
      .catch(() => setError("Não foi possível carregar o carrinho."));
  }, []);

  const run = (task: () => Promise<Cart | null>, openAfter = false) => {
    setError(null);
    startTransition(async () => {
      try {
        setCart(await task());
        if (openAfter) setIsOpen(true);
      } catch {
        setError("Não foi possível atualizar o carrinho. Tente de novo.");
      }
    });
  };

  const value: CartContextValue = {
    cart,
    isOpen,
    isPending,
    error,
    open: () => setIsOpen(true),
    close: () => setIsOpen(false),
    addItem: (variantId) => run(() => addToCartAction(variantId), true),
    updateItem: (lineId, quantity) =>
      run(() => updateCartLineAction(lineId, quantity)),
    removeItem: (lineId) => run(() => removeCartLineAction(lineId)),
  };

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const context = useContext(CartContext);
  if (!context) throw new Error("useCart precisa estar dentro do CartProvider");
  return context;
}
