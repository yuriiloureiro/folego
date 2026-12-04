"use client";

import Link from "next/link";
import { useRef } from "react";
import { navLinks } from "@/lib/nav";

export function MobileMenu() {
  const dialogRef = useRef<HTMLDialogElement>(null);

  // showModal() trava o foco dentro do menu e fecha com Esc automaticamente
  const open = () => dialogRef.current?.showModal();
  const close = () => dialogRef.current?.close();

  return (
    <div className="md:hidden">
      <button
        type="button"
        onClick={open}
        aria-haspopup="dialog"
        className="inline-flex min-h-11 min-w-11 items-center font-mono text-label uppercase tracking-widest"
      >
        Menu
      </button>

      <dialog
        ref={dialogRef}
        aria-label="Menu principal"
        // Fecha ao tocar fora do conteúdo (no fundo do dialog)
        onClick={(e) => {
          if (e.target === e.currentTarget) close();
        }}
        className="m-0 h-dvh max-h-none w-dvw max-w-none bg-ink p-0 text-bone backdrop:bg-transparent"
      >
        <div className="flex h-full flex-col px-4 py-3">
          <div className="flex h-11 items-center justify-between">
            <span className="font-display text-xl font-semibold tracking-tight">
              FÔLEGO
            </span>
            <button
              type="button"
              onClick={close}
              className="inline-flex min-h-11 min-w-11 items-center justify-end font-mono text-label uppercase tracking-widest"
            >
              Fechar
            </button>
          </div>

          <nav aria-label="Principal" className="mt-12 flex-1">
            <ul className="flex flex-col gap-2">
              {navLinks.map((link, i) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    onClick={close}
                    className="flex min-h-11 items-baseline gap-4 py-2 font-display text-h1 leading-none tracking-tight"
                  >
                    <span className="font-mono text-label tracking-widest text-stone">
                      0{i + 1}
                    </span>
                    {link.label}
                  </Link>
                </li>
              ))}
              <li>
                <Link
                  href="/busca"
                  onClick={close}
                  className="flex min-h-11 items-baseline gap-4 py-2 font-display text-h1 leading-none tracking-tight"
                >
                  <span className="font-mono text-label tracking-widest text-stone">
                    05
                  </span>
                  Busca
                </Link>
              </li>
              <li>
                <Link
                  href="/conta"
                  prefetch={false}
                  onClick={close}
                  className="flex min-h-11 items-baseline gap-4 py-2 font-display text-h1 leading-none tracking-tight"
                >
                  <span className="font-mono text-label tracking-widest text-stone">
                    06
                  </span>
                  Conta
                </Link>
              </li>
            </ul>
          </nav>

          <p className="pb-4 font-mono text-label uppercase tracking-widest text-stone">
            ( Projeto de portfólio, sem vendas reais )
          </p>
        </div>
      </dialog>
    </div>
  );
}
