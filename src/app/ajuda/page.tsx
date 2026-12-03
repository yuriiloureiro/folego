import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Ajuda e perguntas frequentes",
  description:
    "Envio, trocas, tamanhos, cuidados com as peças e dúvidas sobre o projeto Fôlego.",
};

const GRUPOS = [
  {
    titulo: "Pedidos e envio",
    itens: [
      {
        p: "Quanto tempo leva a entrega?",
        r: "Entre 3 e 7 dias úteis para a maior parte do Brasil, contados a partir da confirmação do pagamento.",
      },
      {
        p: "O frete é grátis?",
        r: "Sim, para pedidos acima de R$ 399. Abaixo disso, o valor é calculado no carrinho.",
      },
      {
        p: "Como acompanho meu pedido?",
        r: "Você recebe o código de rastreio por e-mail assim que o pedido sai do estoque.",
      },
    ],
  },
  {
    titulo: "Trocas e devoluções",
    itens: [
      {
        p: "Posso trocar ou devolver uma peça?",
        r: "Sim, em até 30 dias após o recebimento, com a peça sem uso e com a etiqueta.",
      },
      {
        p: "Como peço uma troca?",
        r: "Pelo atendimento, informando o número do pedido e a peça. A etiqueta de postagem é por nossa conta.",
      },
    ],
  },
  {
    titulo: "Tamanhos e cuidados",
    itens: [
      {
        p: "Como escolho o tamanho?",
        r: "As peças vão de P a GG, com modelagem reta. Se estiver entre dois tamanhos, escolha o maior para um caimento mais solto.",
      },
      {
        p: "Como lavar as peças?",
        r: "Lave à máquina em água fria (até 30 °C), com cores parecidas, sem amaciante e sem alvejante. Seque à sombra.",
      },
    ],
  },
  {
    titulo: "Sobre o projeto",
    itens: [
      {
        p: "Isso é uma loja de verdade?",
        r: "Não. A Fôlego é um projeto de portfólio do Studio Saimiri: o carrinho funciona, mas nenhuma venda é real.",
      },
      {
        p: "As fotos são reais?",
        r: "Não. Todas as imagens foram geradas com inteligência artificial.",
      },
      {
        p: "Quem fez este site?",
        r: "Design e desenvolvimento de Yuri Loureiro, do Studio Saimiri.",
      },
    ],
  },
];

// Dados estruturados (schema.org/FAQPage), montados a partir das mesmas perguntas
const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: GRUPOS.flatMap((g) => g.itens).map((i) => ({
    "@type": "Question",
    name: i.p,
    acceptedAnswer: { "@type": "Answer", text: i.r },
  })),
};

export default function AjudaPage() {
  return (
    <main id="conteudo" className="px-4 pb-24 pt-12 md:px-8 md:pt-20">
      <header>
        <p className="font-mono text-label uppercase tracking-widest text-muted">
          ( Ajuda )
        </p>
        <h1 className="mt-3 font-display text-h1 leading-[0.9] tracking-tight">
          Como podemos <em className="font-serif font-normal">ajudar</em>
        </h1>
        <p className="mt-6 max-w-xl text-body text-ink/80">
          Esta é uma loja demonstrativa: as respostas abaixo mostram como seriam
          as políticas de uma loja real.
        </p>
      </header>

      <div className="mt-14 space-y-14 md:mt-20 md:space-y-20">
        {GRUPOS.map((g, gi) => (
          <section
            key={g.titulo}
            aria-labelledby={`grupo-${gi}`}
            className="grid gap-6 md:grid-cols-[1fr_2fr] md:gap-16"
          >
            <h2
              id={`grupo-${gi}`}
              className="font-display text-h2 leading-[0.95] tracking-tight"
            >
              {g.titulo}
            </h2>

            <div className="border-b border-ink/15">
              {g.itens.map((item) => (
                <details key={item.p} className="group border-t border-ink/15">
                  <summary className="flex min-h-14 cursor-pointer list-none items-center justify-between gap-6 py-4 font-display text-[length:clamp(1.125rem,2vw,1.5rem)] leading-tight tracking-tight [&::-webkit-details-marker]:hidden">
                    {item.p}
                    <span
                      aria-hidden
                      className="shrink-0 font-mono text-xl transition-transform group-open:rotate-45 motion-reduce:transition-none"
                    >
                      +
                    </span>
                  </summary>
                  <p className="max-w-xl pb-6 text-body text-ink/80">
                    {item.r}
                  </p>
                </details>
              ))}
            </div>
          </section>
        ))}
      </div>

      <section
        aria-labelledby="contato-titulo"
        className="mt-20 border border-ink/15 bg-ink/[0.04] p-6 md:mt-28 md:p-12"
      >
        <h2
          id="contato-titulo"
          className="font-display text-h2 leading-[0.95] tracking-tight"
        >
          Não achou o que procurava?
        </h2>
        <p className="mt-4 max-w-md text-body text-ink/80">
          Como a Fôlego é um projeto, o contato é com quem o criou.
        </p>
        <a
          href="https://studiosaimiri.com/pt"
          target="_blank"
          rel="noopener noreferrer"
          className="mt-6 inline-flex min-h-12 items-center rounded-full bg-ink px-6 font-mono text-label uppercase tracking-widest text-bone hover:bg-ink/90"
        >
          Falar com o Studio Saimiri →
          <span className="sr-only"> (abre em nova aba)</span>
        </a>
      </section>

      {/* "<" escapado para o JSON nunca poder fechar a tag script */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(faqJsonLd).replace(/</g, "\\u003c"),
        }}
      />
    </main>
  );
}
