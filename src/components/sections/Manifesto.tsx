const phrases = [
  "Feito para o intervalo",
  "Respire antes de acelerar",
  "Leve, quieto, preciso",
  "Do amanhecer à recuperação",
];

export function Manifesto() {
  const items = phrases.map((phrase) => (
    <li key={phrase} className="flex items-center gap-8 pr-8">
      <span>{phrase}</span>
      <span aria-hidden className="size-3 shrink-0 rounded-full bg-signal" />
    </li>
  ));

  const listClass =
    "flex shrink-0 font-display text-h2 uppercase leading-none tracking-tight";

  return (
    <section
      aria-label="Manifesto"
      className="overflow-hidden bg-ink py-6 text-bone"
    >
      {/* Duas listas idênticas: ao deslocar 50%, o loop não tem emenda */}
      <div className="marquee flex w-max">
        <ul className={listClass}>{items}</ul>
        <ul aria-hidden className={listClass}>
          {items}
        </ul>
      </div>
    </section>
  );
}
