import Image from "next/image";
import type { ProductDetail } from "@/lib/shopify/products";

type Props = {
  images: ProductDetail["images"];
  title: string;
  number: string;
};

export function ProductGallery({ images, title, number }: Props) {
  const itemClass =
    "relative aspect-[4/5] w-[88vw] shrink-0 snap-center overflow-hidden bg-ink/[0.06] md:w-auto";

  return (
    <ul
      aria-label={`Fotos de ${title}`}
      className="-mx-4 flex snap-x snap-mandatory gap-2 overflow-x-auto px-4 [scrollbar-width:none] md:mx-0 md:grid md:grid-cols-2 md:overflow-visible md:px-0 [&::-webkit-scrollbar]:hidden"
    >
      {images.length > 0
        ? images.map((image, i) => (
            <li key={image.url} className={itemClass}>
              <Image
                src={image.url}
                alt={image.altText ?? title}
                fill
                priority={i === 0}
                sizes="(min-width: 1024px) 30vw, (min-width: 768px) 50vw, 88vw"
                className="object-cover"
              />
            </li>
          ))
        : // Espaço reservado enquanto o produto não tem fotos
          [0, 1, 2].map((i) => (
            <li
              key={i}
              aria-hidden
              className={`${itemClass} grid place-items-center`}
            >
              <span className="font-display text-[8rem] font-light text-ink/10">
                {number}
              </span>
            </li>
          ))}
    </ul>
  );
}
