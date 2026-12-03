import Image from "next/image";
import type { ProductDetail } from "@/lib/shopify/products";

type Props = {
  images: ProductDetail["images"];
  title: string;
  number: string;
};

export function ProductGallery({ images, title, number }: Props) {
  // Base dos itens: no mobile é um carrossel; no desktop, uma grade de 2 colunas
  const itemClass =
    "relative aspect-[4/5] w-[88vw] shrink-0 snap-center overflow-hidden md:w-auto";

  // A 1ª foto (packshot) ocupa a largura toda e aparece inteira
  const firstClass = `${itemClass} md:col-span-2 md:aspect-[5/4]`;

  return (
    <ul
      aria-label={`Fotos de ${title}`}
      className="-mx-4 flex snap-x snap-mandatory gap-2 overflow-x-auto px-4 [scrollbar-width:none] md:mx-0 md:grid md:grid-cols-2 md:overflow-visible md:px-0 [&::-webkit-scrollbar]:hidden"
    >
      {images.length > 0
        ? images.map((image, i) => (
            <li
              key={image.url}
              // Só as fotos de estúdio com fundo osso ficam sem cor de fundo;
              // as demais ganham um cinza suave enquanto carregam
              className={`${i === 0 ? firstClass : `${itemClass} bg-ink/[0.06]`}`}
            >
              <Image
                src={image.url}
                alt={image.altText ?? title}
                fill
                preload={i === 0}
                fetchPriority={i === 0 ? "high" : undefined}
                sizes={
                  i === 0
                    ? "(min-width: 768px) 55vw, 88vw"
                    : "(min-width: 768px) 28vw, 88vw"
                }
                // Packshot: inteiro, sem cortar. Ambientadas: preenchem o quadro
                className={i === 0 ? "object-contain" : "object-cover"}
              />
            </li>
          ))
        : // Espaço reservado enquanto o produto não tem fotos
          [0, 1, 2].map((i) => (
            <li
              key={i}
              aria-hidden
              className={`${itemClass} grid place-items-center bg-ink/[0.06]`}
            >
              <span className="font-display text-[8rem] font-light text-ink/10">
                {number}
              </span>
            </li>
          ))}
    </ul>
  );
}
