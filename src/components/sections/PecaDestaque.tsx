import Image from "next/image";
import Link from "next/link";
import vento from "@/assets/home/destaque-vento.webp";
import detalhe from "@/assets/home/destaque-detalhe.webp";
import peca from "@/assets/home/destaque-peca.webp";

const CAPITULOS = [
  {
    n: "01",
    titulo: "Para o vento",
    texto: "Tecido ripstop leve, que corta a brisa da trilha sem abafar.",
    imagem: vento,
    alt: "Mulher em pé na trilha ao pôr do sol vestindo o Corta-vento Vento musgo, com o cabelo ao vento",
    ajuste: "cover" as const,
  },
  {
    n: "02",
    titulo: "No detalhe",
    texto:
      "Gola alta, zíper frontal e costuras planas, que não marcam por baixo.",
    imagem: detalhe,
    alt: "Detalhe do zíper e da gola do Corta-vento Vento em tecido ripstop musgo",
    ajuste: "cover" as const,
  },
  {
    n: "03",
    titulo: "Para todo dia",
    texto:
      "Cor musgo, corte solto e peso mínimo. A peça que espera na porta, pronta para sair.",
    imagem: peca,
    alt: "Corta-vento Vento na cor musgo, fotografado sobre fundo claro",
    ajuste: "contain" as const,
    cta: true,
  },
];

const HREF_PECA = "/produto/corta-vento-vento";

export function PecaDestaque() {
  return (
    <section
      aria-labelledby="destaque-titulo"
      className="px-4 pb-12 pt-12 md:px-8 md:pb-16 md:pt-16"
    >
      <div className="mb-10 flex items-end justify-between gap-6">
        <div>
          <p className="font-mono text-label uppercase tracking-widest text-muted">
            ( Peça em destaque )
          </p>
          <h2
            id="destaque-titulo"
            className="mt-3 font-display text-h1 leading-[0.9] tracking-tight"
          >
            Corta-vento <em className="font-serif font-normal">Vento</em>
          </h2>
        </div>
        <Link
          href={HREF_PECA}
          className="inline-flex min-h-11 shrink-0 items-center font-mono text-label uppercase tracking-widest underline-offset-4 hover:underline"
        >
          Ver peça →
        </Link>
      </div>

      {/* Celular: carrossel com snap.
          Desktop: cards empilhados, cada um fica preso (sticky) e o próximo desliza por cima. */}
      <ul className="-mx-4 flex snap-x snap-mandatory scroll-px-4 gap-3 overflow-x-auto px-4 pb-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden md:mx-0 md:block md:overflow-visible md:px-0 md:pb-0">
        {CAPITULOS.map((c, i) => (
          <li
            key={c.n}
            className="w-[85vw] max-w-md shrink-0 snap-start md:mb-[14vh] md:w-auto md:max-w-none md:sticky md:last:mb-0"
            // Cada card fica um pouco mais abaixo, para o empilhamento aparecer
            style={{ top: `calc(5.5rem + ${i * 1.25}rem)` }}
          >
            <article className="grid h-full overflow-hidden border border-ink/10 bg-bone md:h-[min(34rem,calc(100svh-9rem))] md:grid-cols-[1.05fr_1fr] md:shadow-[0_-14px_30px_-22px_rgb(0_0_0/0.4)]">
              <div className="relative aspect-[4/5] md:aspect-auto">
                <Image
                  src={c.imagem}
                  alt={c.alt}
                  fill
                  sizes="(min-width: 768px) 45vw, 85vw"
                  className={
                    c.ajuste === "cover" ? "object-cover" : "object-contain p-6"
                  }
                />
              </div>

              <div className="flex flex-col justify-between gap-8 p-5 md:p-10">
                <p className="font-mono text-label tracking-widest text-muted">
                  {c.n} / 0{CAPITULOS.length}
                </p>
                <div>
                  <h3 className="font-display text-h2 leading-[0.95] tracking-tight">
                    {c.titulo}
                  </h3>
                  <p className="mt-4 max-w-sm text-body text-ink/80">
                    {c.texto}
                  </p>
                </div>
                {c.cta ? (
                  <Link
                    href={HREF_PECA}
                    className="inline-flex min-h-12 items-center self-start rounded-full bg-ink px-6 font-mono text-label uppercase tracking-widest text-bone hover:bg-ink/90"
                  >
                    Ver o corta-vento →
                  </Link>
                ) : (
                  <span aria-hidden />
                )}
              </div>
            </article>
          </li>
        ))}
      </ul>
    </section>
  );
}
