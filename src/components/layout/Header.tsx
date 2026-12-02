import Link from "next/link";
import { navLinks } from "@/lib/nav";
import { MobileMenu } from "./MobileMenu";

export function Header() {
  return (
    <header className="sticky top-0 z-40 border-b border-ink/10 bg-bone">
      <div className="mx-auto grid h-16 max-w-[1800px] grid-cols-[1fr_auto_1fr] items-center px-4 md:px-8">
        {/* Esquerda: menu no celular, links no desktop */}
        <div className="flex items-center">
          <MobileMenu />
          <nav aria-label="Principal" className="hidden md:block">
            <ul className="flex gap-6">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="inline-flex min-h-11 items-center font-mono text-label uppercase tracking-widest underline-offset-4 hover:underline"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>

        {/* Centro: wordmark */}
        <Link
          href="/"
          aria-label="Fôlego, página inicial"
          className="font-display text-xl font-semibold tracking-tight"
        >
          FÔLEGO
        </Link>

        {/* Direita: busca (desktop) e carrinho */}
        <div className="flex items-center justify-end gap-6">
          <Link
            href="/busca"
            className="hidden min-h-11 items-center font-mono text-label uppercase tracking-widest underline-offset-4 hover:underline md:inline-flex"
          >
            Busca
          </Link>
          {/* Contador fixo por enquanto; a lógica do carrinho vem depois */}
          <button
            type="button"
            aria-label="Abrir carrinho, 0 itens"
            className="inline-flex min-h-11 min-w-11 items-center justify-end font-mono text-label uppercase tracking-widest"
          >
            Carrinho (0)
          </button>
        </div>
      </div>
    </header>
  );
}
