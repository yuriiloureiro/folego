import Link from "next/link";

type Props = {
  href: string;
  children: React.ReactNode;
  variant?: "solid" | "outline";
};

// Botão em forma de link. Altura mínima de 48px para facilitar o toque.
export function ButtonLink({ href, children, variant = "solid" }: Props) {
  const base =
    "inline-flex min-h-12 items-center gap-2 rounded-full px-6 font-mono text-label uppercase tracking-widest transition-colors";
  const styles =
    variant === "solid"
      ? "bg-ink text-bone hover:bg-moss"
      : "border border-ink text-ink hover:bg-ink hover:text-bone";

  return (
    <Link href={href} className={`${base} ${styles}`}>
      {children}
      <span aria-hidden>→</span>
    </Link>
  );
}
