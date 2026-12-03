import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Página não encontrada",
};

const pill =
  "inline-flex min-h-12 items-center rounded-full px-6 font-mono text-label uppercase tracking-widest";

export default function NotFound() {
  return (
    <main id="conteudo" className="px-4 pb-24 pt-12 md:px-8 md:pt-20">
      <p className="font-mono text-label uppercase tracking-widest text-muted">
        ( 404 )
      </p>

      {/* O número é decorativo: o título logo abaixo já diz o que aconteceu */}
      <p
        aria-hidden
        className="breathe mt-6 select-none font-display text-[length:min(34vw,24rem)] leading-[0.8] tracking-tighter md:mt-10"
      >
        404
      </p>

      <h1 className="mt-10 font-display text-h1 leading-[0.9] tracking-tight md:mt-14">
        Perdemos o <em className="font-serif font-normal">fôlego</em>
      </h1>
      <p className="mt-6 max-w-md text-body text-ink/80">
        Essa página não existe ou mudou de lugar. Respire e escolha por onde
        seguir.
      </p>

      <nav aria-label="Para onde ir" className="mt-10">
        <ul className="flex flex-wrap gap-3">
          <li>
            <Link
              href="/"
              className={`${pill} bg-ink text-bone hover:bg-ink/90`}
            >
              Voltar ao início
            </Link>
          </li>
          <li>
            <Link
              href="/loja"
              className={`${pill} border border-ink/40 hover:border-ink`}
            >
              Ver a loja
            </Link>
          </li>
          <li>
            <Link
              href="/busca"
              className={`${pill} border border-ink/40 hover:border-ink`}
            >
              Buscar
            </Link>
          </li>
        </ul>
      </nav>
    </main>
  );
}
