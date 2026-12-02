export default function Home() {
  return (
    <main
      id="conteudo"
      className="mx-auto flex min-h-[calc(100dvh-4rem)] max-w-5xl flex-col justify-center gap-8 px-6 py-16"
    >
      <p className="font-mono text-label uppercase tracking-widest text-muted">
        ( Teste de base )
      </p>

      <h1 className="font-display text-h1 leading-[0.9] tracking-tight">
        Movimento com <em className="font-serif font-normal">respiro</em>
      </h1>

      <p className="max-w-prose text-body text-muted">
        Texto de corpo em Instrument Sans. Se você está lendo isto com a fonte
        certa, a base está funcionando.
      </p>

      <div className="flex gap-3" aria-label="Paleta da marca">
        <span className="size-12 rounded-full border border-ink/20 bg-bone" />
        <span className="size-12 rounded-full bg-ink" />
        <span className="size-12 rounded-full bg-stone" />
        <span className="size-12 rounded-full bg-moss" />
        <span className="size-12 rounded-full bg-signal" />
      </div>
    </main>
  );
}
