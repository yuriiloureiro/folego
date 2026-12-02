"use client";

import { useRef } from "react";

type Props = {
  label: string;
  children: React.ReactNode;
};

// Lista que rola na horizontal. No celular: deslize com o dedo.
// No desktop: setas, que andam um card por vez.
export function Rail({ label, children }: Props) {
  const listRef = useRef<HTMLUListElement>(null);

  const scrollByCard = (direction: 1 | -1) => {
    const list = listRef.current;
    if (!list) return;

    const card = list.firstElementChild as HTMLElement | null;
    const step = card
      ? card.getBoundingClientRect().width + 16
      : list.clientWidth * 0.8;
    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    list.scrollBy({
      left: direction * step,
      behavior: reduceMotion ? "auto" : "smooth",
    });
  };

  const arrowClass =
    "grid size-12 place-items-center rounded-full border border-ink transition-colors hover:bg-ink hover:text-bone";

  return (
    <div>
      <div className="mb-4 hidden justify-end gap-2 px-4 sm:flex md:px-8">
        <button
          type="button"
          onClick={() => scrollByCard(-1)}
          aria-label="Produtos anteriores"
          className={arrowClass}
        >
          ←
        </button>
        <button
          type="button"
          onClick={() => scrollByCard(1)}
          aria-label="Próximos produtos"
          className={arrowClass}
        >
          →
        </button>
      </div>

      {/* tabIndex permite rolar com as setas do teclado */}
      <ul
        ref={listRef}
        aria-label={label}
        tabIndex={0}
        className="flex snap-x snap-mandatory gap-4 overflow-x-auto scroll-px-4 px-4 pb-4 [scrollbar-width:none] md:scroll-px-8 md:px-8 [&::-webkit-scrollbar]:hidden"
      >
        {children}
      </ul>
    </div>
  );
}
