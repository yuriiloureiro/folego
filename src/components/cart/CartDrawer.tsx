// src/components/cart/CartDrawer.tsx
"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef } from "react";
import { formatPrice } from "@/lib/format";
import { useCart } from "./CartProvider";
import { FreeShippingBar } from "./FreeShippingBar";

const MAX_QUANTITY = 10; // mesmo limite validado no servidor

export function CartDrawer() {
  const { cart, isOpen, isPending, error, close, updateItem, removeItem } =
    useCart();
  const dialogRef = useRef<HTMLDialogElement>(null);

  // Sincroniza o estado do React com o <dialog> nativo
  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (isOpen && !dialog.open) dialog.showModal();
    if (!isOpen && dialog.open) dialog.close();
  }, [isOpen]);

  const lines = cart?.lines ?? [];
  const count = cart?.totalQuantity ?? 0;

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby="cart-title"
      // Esc (ou close()) dispara "close": avisamos o provider
      onClose={close}
      // Clique no fundo escurecido fecha (o alvo é o próprio <dialog>)
      onClick={(e) => {
        if (e.target === e.currentTarget) close();
      }}
      className="drawer m-0 ml-auto h-dvh max-h-dvh w-full max-w-md bg-bone p-0 text-ink backdrop:bg-ink/40"
    >
      <div aria-busy={isPending} className="flex h-full w-full flex-col">
        {/* Cabeçalho */}
        <div className="flex items-center justify-between border-b border-ink/15 px-5 py-2">
          <h2
            id="cart-title"
            className="font-mono text-label uppercase tracking-widest"
          >
            Carrinho ({count})
          </h2>
          <button
            type="button"
            onClick={close}
            className="inline-flex min-h-11 min-w-11 items-center justify-end font-mono text-label uppercase tracking-widest"
          >
            Fechar
          </button>
        </div>

        {/* Barra de frete grátis (só quando há itens) */}
        {cart && lines.length > 0 && (
          <FreeShippingBar
            subtotal={Number(cart.cost.subtotalAmount.amount)}
            currency={cart.cost.subtotalAmount.currencyCode}
          />
        )}

        {/* Conteúdo */}
        {lines.length === 0 ? (
          <div className="flex flex-1 flex-col items-start justify-center gap-6 px-5">
            <p className="font-display text-h2 leading-none">
              Nada por aqui
              <span className="font-serif italic"> ainda</span>
            </p>
            <Link
              href="/loja"
              onClick={close}
              className="inline-flex min-h-12 items-center rounded-full bg-ink px-8 font-mono text-label uppercase tracking-widest text-bone transition-colors hover:bg-moss"
            >
              Ver a loja
            </Link>
          </div>
        ) : (
          <ul
            className={`flex-1 divide-y divide-ink/15 overflow-y-auto px-5 transition-opacity ${
              isPending ? "opacity-60" : ""
            }`}
          >
            {lines.map((line) => {
              const { product, selectedOptions, image } = line.merchandise;
              // Produtos sem variações têm a opção "Default Title": não mostramos
              const options = selectedOptions
                .filter((o) => o.value !== "Default Title")
                .map((o) => `${o.name}: ${o.value}`)
                .join(" · ");

              return (
                <li key={line.id} className="flex gap-4 py-5">
                  {/* Foto do item; sem foto, cai no quadradinho com a inicial */}
                  <div className="relative aspect-square w-20 shrink-0">
                    {image ? (
                      <Image
                        src={image.url}
                        // Decorativa: o nome do produto já está escrito ao lado
                        alt=""
                        fill
                        sizes="80px"
                        className="object-contain"
                      />
                    ) : (
                      <div
                        aria-hidden="true"
                        className="flex h-full w-full items-end bg-stone/30 p-2 font-mono text-label"
                      >
                        {product.title.charAt(0)}
                      </div>
                    )}
                  </div>

                  <div className="flex min-w-0 flex-1 flex-col gap-3">
                    <div className="flex items-start justify-between gap-3">
                      <div className="min-w-0">
                        <Link
                          href={`/produto/${product.handle}`}
                          onClick={close}
                          className="block font-sans text-body font-medium leading-snug underline-offset-4 hover:underline"
                        >
                          {product.title}
                        </Link>
                        {options && (
                          <p className="mt-1 font-mono text-label uppercase tracking-widest text-muted">
                            {options}
                          </p>
                        )}
                      </div>
                      <p className="shrink-0 font-mono text-label">
                        {formatPrice(
                          line.cost.totalAmount.amount,
                          line.cost.totalAmount.currencyCode,
                        )}
                      </p>
                    </div>

                    <div className="flex items-center justify-between">
                      {/* Seletor de quantidade */}
                      <div className="inline-flex items-center rounded-full border border-ink/25">
                        <button
                          type="button"
                          disabled={isPending}
                          onClick={() => updateItem(line.id, line.quantity - 1)}
                          aria-label={`Diminuir quantidade de ${product.title}`}
                          className="inline-flex min-h-11 min-w-11 items-center justify-center disabled:opacity-50"
                        >
                          −
                        </button>
                        <span
                          className="min-w-6 text-center font-mono text-label"
                          aria-live="polite"
                        >
                          {line.quantity}
                        </span>
                        <button
                          type="button"
                          disabled={isPending || line.quantity >= MAX_QUANTITY}
                          onClick={() => updateItem(line.id, line.quantity + 1)}
                          aria-label={`Aumentar quantidade de ${product.title}`}
                          className="inline-flex min-h-11 min-w-11 items-center justify-center disabled:opacity-50"
                        >
                          +
                        </button>
                      </div>

                      <button
                        type="button"
                        disabled={isPending}
                        onClick={() => removeItem(line.id)}
                        aria-label={`Remover ${product.title} do carrinho`}
                        className="inline-flex min-h-11 items-center font-mono text-label uppercase tracking-widest text-muted underline underline-offset-4 hover:text-ink disabled:opacity-50"
                      >
                        Remover
                      </button>
                    </div>
                  </div>
                </li>
              );
            })}
          </ul>
        )}

        {/* Mensagem de erro (anunciada por leitores de tela) */}
        {error && (
          <p role="alert" className="px-5 py-3 font-mono text-label text-ink">
            {error}
          </p>
        )}

        {/* Rodapé com subtotal e checkout */}
        {cart && lines.length > 0 && (
          <div className="flex flex-col gap-4 border-t border-ink/15 px-5 py-5">
            <div className="flex items-baseline justify-between">
              <span className="font-mono text-label uppercase tracking-widest">
                Subtotal
              </span>
              <span className="font-display text-h2 leading-none">
                {formatPrice(
                  cart.cost.subtotalAmount.amount,
                  cart.cost.subtotalAmount.currencyCode,
                )}
              </span>
            </div>
            <p className="font-mono text-label text-muted">
              Frete grátis a partir de R$ 399. Impostos e frete calculados no
              checkout.
            </p>
            <a
              href={cart.checkoutUrl}
              className="inline-flex min-h-14 items-center justify-center rounded-full bg-ink px-8 font-mono text-label uppercase tracking-widest text-bone transition-colors hover:bg-moss"
            >
              Finalizar compra
            </a>
            <p className="text-center font-mono text-label text-muted">
              ( Projeto de portfólio, sem vendas reais )
            </p>
          </div>
        )}
      </div>
    </dialog>
  );
}
