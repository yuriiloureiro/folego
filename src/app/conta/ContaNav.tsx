"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

// Etapa 4c acrescenta "Pedidos" entre Resumo e Endereços.
const ITENS = [
  { href: "/conta", label: "Resumo", exato: true },
  { href: "/conta/pedidos", label: "Pedidos", exato: false },
  { href: "/conta/enderecos", label: "Endereços", exato: false },
  { href: "/conta/dados", label: "Dados", exato: false },
];

const linkBase =
  "inline-flex min-h-11 items-center whitespace-nowrap font-mono text-label uppercase tracking-widest underline-offset-4 hover:underline";

export function ContaNav() {
  const pathname = usePathname();

  return (
    <nav aria-label="Área do cliente" className="-mx-4 md:mx-0">
      {/* Celular: abas em linha com rolagem. Desktop: lista vertical. */}
      <ul className="flex gap-6 overflow-x-auto px-4 md:flex-col md:gap-1 md:overflow-visible md:px-0">
        {ITENS.map((item) => {
          const ativo = item.exato
            ? pathname === item.href
            : pathname === item.href || pathname.startsWith(`${item.href}/`);
          return (
            <li key={item.href}>
              <Link
                href={item.href}
                prefetch={false}
                aria-current={ativo ? "page" : undefined}
                className={`${linkBase} ${ativo ? "underline" : ""}`}
              >
                {item.label}
              </Link>
            </li>
          );
        })}
        <li className="md:mt-6">
          {/* <a> comum: sai da conta e não deve ser pré-carregado */}
          <a href="/conta/sair" className={`${linkBase} text-muted`}>
            Sair
          </a>
        </li>
      </ul>
    </nav>
  );
}
