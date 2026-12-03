// Texto grande que "acende" palavra por palavra enquanto você rola.
// *palavra* vira serifada em itálico, igual ao "intervalo" do rodapé.
const TEXTO =
  "A Fôlego nasce da pausa entre uma passada e outra. Roupas simples, que não pedem atenção, para quem corre, treina e descansa no próprio ritmo. Sem pressa e sem barulho: só o *intervalo* em que tudo respira.";

function paraPalavras(texto: string) {
  return texto
    .split(/(\*[^*]+\*)/)
    .filter(Boolean)
    .flatMap((parte) => {
      const enfase = parte.startsWith("*");
      const limpo = enfase ? parte.slice(1, -1) : parte;
      return limpo
        .split(/\s+/)
        .filter(Boolean)
        .map((palavra) => ({ palavra, enfase }));
    });
}

export default function ManifestoReveal() {
  const palavras = paraPalavras(TEXTO);

  return (
    <section
      aria-labelledby="manifesto-titulo"
      className="px-4 pb-12 pt-12 md:px-8 md:pb-16 md:pt-16"
    >
      <h2
        id="manifesto-titulo"
        className="mb-8 font-mono text-label uppercase tracking-widest text-muted md:mb-12"
      >
        ( Manifesto )
      </h2>
      <p className="max-w-5xl font-display text-[length:clamp(2rem,6vw,5.5rem)] leading-[1.02] tracking-tight">
        {palavras.map((p, i) => (
          <span
            key={i}
            className={
              p.enfase ? "reveal-word font-serif italic" : "reveal-word"
            }
          >
            {p.palavra}{" "}
          </span>
        ))}
      </p>
    </section>
  );
}
