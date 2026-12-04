import { getImageProps } from "next/image";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { LiveClock } from "@/components/ui/LiveClock";
import heroDesktop from "@/assets/hero/hero-desktop.webp";
import heroMobile from "@/assets/hero/hero-mobile.webp";

export function Hero() {
  // Art direction: cada tela baixa só a foto que serve para ela.
  // A imagem do hero é o LCP, então carrega já e com prioridade alta.
  const common = {
    alt: "Mulher caminhando em uma trilha à beira-mar ao pôr do sol, vestindo camiseta bege e short preto",
    sizes: "100vw",
    loading: "eager" as const,
    fetchPriority: "high" as const,
  };

  const {
    props: { srcSet: desktop },
  } = getImageProps({ ...common, src: heroDesktop });

  const {
    props: { srcSet: mobile, ...img },
  } = getImageProps({ ...common, src: heroMobile });

  return (
    <section
      aria-labelledby="hero-title"
      className="relative isolate flex min-h-[calc(100svh-6.25rem)] flex-col overflow-hidden bg-bone px-4 pb-8 pt-6 md:justify-between md:px-8"
    >
      {/* Foto de fundo: a larga só em telas deitadas (landscape) a partir de 768px;
          todo o resto (celular e tablet em pé) usa a vertical */}
      <picture className="absolute inset-0 -z-10">
        <source
          media="(min-width: 768px) and (min-aspect-ratio: 1/1)"
          srcSet={desktop}
        />
        <source srcSet={mobile} />
        <img
          // Foto de fundo decorativa: o H1 já diz o que a seção comunica.
          // Fica antes do spread: se `img` trouxer um alt próprio, ele prevalece.
          alt=""
          {...img}
          // Na foto larga, ancora perto do topo: o rosto nunca é cortado
          className="h-full w-full object-cover object-[65%_center] md:landscape:object-[90%_10%]"
        />
      </picture>

      {/* Degradê osso na base: garante contraste do texto sobre o mato escuro */}
      <div
        aria-hidden
        className="absolute inset-x-0 bottom-0 -z-10 h-2/5 bg-gradient-to-t from-bone/90 via-bone/50 to-transparent"
      />

      <div className="flex items-start justify-between">
        <LiveClock />
        <p className="font-mono text-label uppercase tracking-widest">
          ( Coleção 01 )
        </p>
      </div>

      {/* No celular o título fica no céu, acima da corredora.
          No desktop ele é menor (≈60% da largura) para não cobrir a modelo */}
      <h1
        id="hero-title"
        className="breathe mt-6 whitespace-nowrap font-display text-hero leading-[0.8] tracking-tighter md:mt-0 md:text-[length:min(14.5vw,18rem)]"
      >
        FÔLEGO
        <span className="sr-only"> | roupas de corrida e bem-estar</span>
      </h1>

      <div className="mt-auto flex flex-col gap-6 md:mt-0 md:flex-row md:items-end md:justify-between">
        <p className="max-w-[14ch] font-display text-h2 leading-[0.95] tracking-tight">
          Movimento com <em className="font-serif font-normal">respiro</em>
        </p>
        <div className="flex flex-wrap gap-3">
          <ButtonLink href="/loja">Ver a loja</ButtonLink>
          <ButtonLink href="/colecoes" variant="outline">
            Coleções
          </ButtonLink>
        </div>
      </div>
    </section>
  );
}
