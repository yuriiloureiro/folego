import type { Metadata } from "next";
import { PaginaLegal } from "@/components/legal/PaginaLegal";

export const metadata: Metadata = {
  title: "Termos de uso",
  description:
    "Condições de uso da Fôlego, loja de demonstração do Studio Saimiri, feita para portfólio.",
  alternates: { canonical: "/termos" },
};

export default function TermosPage() {
  return (
    <PaginaLegal
      titulo="Termos de uso"
      atualizado="4 de dezembro de 2026"
      intro="Ao usar este site, você concorda com as condições abaixo. Elas são curtas porque a Fôlego é um projeto de demonstração."
      secoes={[
        {
          titulo: "O que é a Fôlego",
          paragrafos: [
            "A Fôlego é uma loja fictícia criada pelo Studio Saimiri para mostrar recursos de e-commerce: catálogo, carrinho, checkout, frete e área do cliente. Os produtos não existem e nada é enviado.",
          ],
        },
        {
          titulo: "Compras de teste",
          paragrafos: [
            "O checkout funciona em modo de teste. Use apenas o cartão de teste indicado; nunca informe dados reais de cartão. Nenhum valor é cobrado e nenhum pedido é entregue.",
          ],
        },
        {
          titulo: "Conta",
          paragrafos: [
            "Você pode criar uma conta para experimentar a área do cliente. Os dados de teste podem ser removidos a qualquer momento, sem aviso.",
          ],
        },
        {
          titulo: "Conteúdo",
          paragrafos: [
            "Textos, design e código pertencem ao Studio Saimiri. As imagens foram geradas por inteligência artificial. Não reproduza o conteúdo sem autorização.",
          ],
        },
        {
          titulo: "Responsabilidade",
          paragrafos: [
            "O site é oferecido como está, para demonstração, e pode mudar ou sair do ar. O Studio Saimiri não se responsabiliza por decisões tomadas com base em conteúdo de uma loja fictícia.",
          ],
        },
        {
          titulo: "Lei aplicável e contato",
          paragrafos: [
            "Estes termos seguem a lei brasileira. Dúvidas ou pedidos: studiosaimiri.com.",
          ],
        },
      ]}
    />
  );
}
