import { ButtonLink } from "@/components/ui/ButtonLink";
import { LiveClock } from "@/components/ui/LiveClock";

export function Hero() {
  return (
    <section
      aria-labelledby="hero-title"
      className="relative isolate flex min-h-[calc(100svh-4rem)] flex-col justify-between overflow-hidden px-4 pb-8 pt-6 md:px-8"
    >
      {/* Espaço reservado para a foto (a imagem real entra no próximo passo) */}
      <div
        aria-hidden
        className="absolute inset-0 -z-10 bg-gradient-to-b from-stone/30 to-bone"
      />

      <div className="flex items-start justify-between">
        <LiveClock />
        <p className="font-mono text-label uppercase tracking-widest">
          ( Coleção 01 )
        </p>
      </div>

      <h1
        id="hero-title"
        className="breathe whitespace-nowrap font-display text-hero leading-[0.8] tracking-tighter"
      >
        FÔLEGO
        <span className="sr-only"> | roupas de corrida e bem-estar</span>
      </h1>

      <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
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
