const columns = [
  {
    title: "Loja",
    links: [
      { label: "Todas as peças", href: "/loja" },
      { label: "Coleções", href: "/colecoes" },
      { label: "Busca", href: "/busca" },
    ],
  },
  {
    title: "Marca",
    links: [
      { label: "Sobre a Fôlego", href: "/marca" },
      { label: "Ajuda", href: "/ajuda" },
      { label: "Privacidade", href: "/privacidade" },
      { label: "Termos", href: "/termos" },
    ],
  },
] as const;

// min-h-11 = 44px de altura de toque
const linkClass =
  "inline-flex min-h-11 items-center font-mono text-label uppercase tracking-widest text-bone/70 underline-offset-4 transition-colors hover:text-bone hover:underline";

export function Footer() {
  return (
    <footer className="site-footer bg-ink text-bone">
      <div className="px-4 pt-16 md:px-8 md:pt-24">
        <div className="grid gap-12 md:grid-cols-[1.4fr_2fr]">
          <p className="max-w-[12ch] font-display text-h2 leading-[0.95] tracking-tight">
            Feito para o <em className="font-serif font-normal">intervalo</em>
          </p>

          <nav
            aria-label="Rodapé"
            className="grid grid-cols-2 gap-x-6 gap-y-10 md:grid-cols-3"
          >
            {columns.map((column) => (
              <div key={column.title}>
                <h2 className="font-mono text-label uppercase tracking-widest text-bone/60">
                  {column.title}
                </h2>
                <ul className="mt-3">
                  {column.links.map((link) => (
                    <li key={link.href}>
                      <a href={link.href} className={linkClass}>
                        {link.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}

            <div>
              <h2 className="font-mono text-label uppercase tracking-widest text-bone/60">
                Projeto
              </h2>
              <ul className="mt-3">
                <li>
                  <a
                    href="https://studiosaimiri.com/pt"
                    target="_blank"
                    rel="noopener noreferrer"
                    className={linkClass}
                  >
                    Studio Saimiri
                    <span className="sr-only"> (abre em nova aba)</span>
                  </a>
                </li>
              </ul>
            </div>
          </nav>
        </div>

        {/* Marca gigante: decorativa, o nome já está no título da página.
            O tamanho da letra acompanha a largura do contêiner (cqw),
            então a palavra sempre preenche a linha de margem a margem */}
        <div className="mt-16 [container-type:inline-size] md:mt-24">
          <p
            aria-hidden
            className="-ml-[0.075em] select-none whitespace-nowrap font-display text-[length:28.6cqw] font-bold leading-[0.8] tracking-tighter"
          >
            FÔLEGO
          </p>
        </div>

        <div className="mt-10 flex flex-col gap-2 border-t border-bone/20 py-6 font-mono text-label text-bone/60 md:flex-row md:justify-between">
          <p>© 2026 Fôlego · Projeto de portfólio, sem vendas reais</p>
          <p>Imagens geradas por IA</p>
        </div>
      </div>
    </footer>
  );
}
