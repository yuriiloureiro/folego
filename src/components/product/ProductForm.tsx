"use client";

import { useState } from "react";
import type { ProductDetail } from "@/lib/shopify/products";
import { useCart } from "@/components/cart/CartProvider";

type Props = { product: ProductDetail };

export function ProductForm({ product }: Props) {
  // Começa na primeira variante disponível
  const first =
    product.variants.find((v) => v.availableForSale) ?? product.variants[0];

  const [selected, setSelected] = useState<Record<string, string>>(
    Object.fromEntries(first.selectedOptions.map((o) => [o.name, o.value])),
  );
  const { addItem, isPending } = useCart();

  // A variante que corresponde a todas as escolhas atuais
  const variant = product.variants.find((v) =>
    v.selectedOptions.every((o) => selected[o.name] === o.value),
  );

  // Esta opção existe e está disponível, mantendo as outras escolhas?
  const isAvailable = (name: string, value: string) =>
    product.variants.some(
      (v) =>
        v.availableForSale &&
        v.selectedOptions.every((o) =>
          o.name === name ? o.value === value : selected[o.name] === o.value,
        ),
    );

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        if (variant?.availableForSale) addItem(variant.id);
      }}
      className="flex flex-col gap-6"
    >
      {product.options.map((option) =>
        option.values.length > 1 ? (
          <fieldset key={option.name}>
            <legend className="mb-3 font-mono text-label uppercase tracking-widest">
              {option.name}:{" "}
              <span className="text-muted">{selected[option.name]}</span>
            </legend>
            <div className="flex flex-wrap gap-2">
              {option.values.map((value) => (
                <label key={value} className="relative">
                  <input
                    type="radio"
                    name={option.name}
                    value={value}
                    checked={selected[option.name] === value}
                    disabled={!isAvailable(option.name, value)}
                    onChange={() =>
                      setSelected((prev) => ({ ...prev, [option.name]: value }))
                    }
                    className="peer sr-only"
                  />
                  <span className="inline-flex min-h-12 min-w-12 cursor-pointer items-center justify-center rounded-full border border-ink/30 px-4 font-mono text-label uppercase transition-colors hover:border-ink peer-checked:border-ink peer-checked:bg-ink peer-checked:text-bone peer-focus-visible:outline peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-ink peer-disabled:cursor-not-allowed peer-disabled:line-through peer-disabled:opacity-40">
                    {value}
                  </span>
                </label>
              ))}
            </div>
          </fieldset>
        ) : (
          <p
            key={option.name}
            className="font-mono text-label uppercase tracking-widest"
          >
            {option.name}:{" "}
            <span className="text-muted">{option.values[0]}</span>
          </p>
        ),
      )}

      <button
        type="submit"
        disabled={!variant?.availableForSale || isPending}
        className="inline-flex min-h-14 items-center justify-center rounded-full bg-ink px-8 font-mono text-label uppercase tracking-widest text-bone transition-colors hover:bg-moss disabled:cursor-not-allowed disabled:opacity-50"
      >
        {!variant?.availableForSale
          ? "Esgotado"
          : isPending
            ? "Adicionando…"
            : "Adicionar ao carrinho"}
      </button>

      <p className="font-mono text-label uppercase tracking-widest text-muted">
        ( Projeto de portfólio, sem vendas reais )
      </p>
    </form>
  );
}
