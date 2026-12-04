import type { Metadata } from "next";
import { ContaNav } from "./ContaNav";

// Área privada: fora do Google.
export const metadata: Metadata = {
  robots: { index: false, follow: false },
};

export default function ContaLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <main id="conteudo" className="px-4 pb-24 pt-12 md:px-8 md:pt-20">
      <div className="mx-auto max-w-[1800px]">
        <p className="font-mono text-label uppercase tracking-widest text-muted">
          ( Minha conta )
        </p>
        <div className="mt-8 grid gap-10 md:grid-cols-[14rem_1fr] md:gap-16">
          <ContaNav />
          <div>{children}</div>
        </div>
      </div>
    </main>
  );
}
