import type { Metadata } from "next";
import { PaginaLegal } from "@/components/legal/PaginaLegal";

export const metadata: Metadata = {
  title: "Política de privacidade",
  description:
    "Como a Fôlego, loja de demonstração do Studio Saimiri, trata os dados de quem cria uma conta.",
  alternates: { canonical: "/privacidade" },
};

export default function PrivacidadePage() {
  return (
    <PaginaLegal
      titulo="Privacidade"
      atualizado="4 de dezembro de 2026"
      intro="A Fôlego é um projeto de portfólio do Studio Saimiri: uma loja de demonstração, sem vendas reais. Esta página explica, de forma direta, quais dados a conta e o carrinho usam e para quê."
      secoes={[
        {
          titulo: "Quais dados usamos",
          paragrafos: [
            "Ao criar uma conta: seu e-mail e, se você informar, nome, sobrenome, telefone e endereços.",
            "Ao fazer um pedido de teste: os itens, o endereço de entrega e o histórico do pedido. Nenhum pagamento real é cobrado, e o cartão usado é de teste.",
          ],
        },
        {
          titulo: "Como você entra na conta",
          paragrafos: [
            "O login é feito pela Shopify, com um código enviado ao seu e-mail ou, se preferir, pela sua conta Google. A Fôlego não vê nem guarda a sua senha do Google.",
          ],
        },
        {
          titulo: "Cookies",
          paragrafos: [
            "Usamos apenas cookies necessários para o funcionamento: manter você conectado à conta e guardar o carrinho. Não usamos cookies de publicidade.",
          ],
        },
        {
          titulo: "Com quem os dados são compartilhados",
          paragrafos: [
            "Com a Shopify, que opera a loja, o checkout e as contas de clientes; com o Google, apenas se você escolher entrar com o Google; e com a Vercel, que hospeda o site.",
            "Não vendemos dados e não os usamos para publicidade.",
          ],
        },
        {
          titulo: "Seus direitos",
          paragrafos: [
            "Conforme a Lei Geral de Proteção de Dados (LGPD), você pode pedir acesso, correção ou exclusão dos seus dados. Como é uma loja de demonstração, os dados podem ser apagados a qualquer momento.",
            "Para qualquer pedido, fale conosco pelo site do Studio Saimiri: studiosaimiri.com.",
          ],
        },
      ]}
    />
  );
}
