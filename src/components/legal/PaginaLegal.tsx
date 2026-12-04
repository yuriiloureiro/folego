// Modelo compartilhado das páginas de privacidade e termos.
export type SecaoLegal = { titulo: string; paragrafos: string[] };

type Props = {
  titulo: string;
  atualizado: string;
  intro: string;
  secoes: SecaoLegal[];
};

export function PaginaLegal({ titulo, atualizado, intro, secoes }: Props) {
  return (
    <main id="conteudo" className="px-5 pb-24 pt-24 md:px-10 md:pt-32">
      <div className="max-w-3xl">
        <p className="font-mono text-label uppercase tracking-widest text-muted">
          ( Atualizado em {atualizado} )
        </p>
        <h1 className="mt-6 font-display text-h1 leading-[0.9] tracking-tight">
          <em className="font-serif font-normal">{titulo}</em>
        </h1>
        <p className="mt-8 text-body text-ink/80">{intro}</p>

        {secoes.map((s) => (
          <section key={s.titulo} className="mt-12">
            <h2 className="font-display text-h2 leading-none">{s.titulo}</h2>
            {s.paragrafos.map((p, i) => (
              <p key={i} className="mt-4 text-body text-ink/80">
                {p}
              </p>
            ))}
          </section>
        ))}
      </div>
    </main>
  );
}
