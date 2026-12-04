// Mostrado enquanto os dados do cliente carregam (evita a tela "pular").
export function ContaEsqueleto() {
  return (
    <div aria-busy="true">
      <span className="sr-only" role="status">
        Carregando…
      </span>
      <div className="h-14 max-w-md animate-pulse bg-ink/[0.06] motion-reduce:animate-none" />
      <div className="mt-10 grid gap-6 md:grid-cols-3">
        {[0, 1, 2].map((i) => (
          <div
            key={i}
            className="h-32 animate-pulse bg-ink/[0.06] motion-reduce:animate-none"
          />
        ))}
      </div>
    </div>
  );
}
