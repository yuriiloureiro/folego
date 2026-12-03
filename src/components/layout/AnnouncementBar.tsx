// Faixa fixa no topo da página, sem botão de fechar (menos JS e nenhum estado).
// No celular o texto é curto para não quebrar linha.
export default function AnnouncementBar() {
  return (
    <div className="flex h-9 items-center justify-center bg-ink px-4 text-center font-mono text-label uppercase tracking-widest text-bone">
      <p>
        <span className="hidden md:inline">Projeto de portfólio · </span>
        Frete grátis acima de R$ 399
      </p>
    </div>
  );
}
