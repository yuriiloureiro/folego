import { Hero } from "@/components/sections/Hero";
import { Manifesto } from "@/components/sections/Manifesto";
import { NewArrivals } from "@/components/sections/NewArrivals";
import PorMovimento from "@/components/sections/PorMovimento";
import ManifestoReveal from "@/components/sections/ManifestoReveal";
import { PausaRespiro } from "@/components/sections/PausaRespiro";
import { PecaDestaque } from "@/components/sections/PecaDestaque";
import { Lookbook } from "@/components/sections/Lookbook";
import { JsonLd } from "@/components/seo/JsonLd";
import { SITE_DESCRIPTION, SITE_NAME, SITE_URL } from "@/lib/site";

const dadosSite = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": `${SITE_URL}/#organizacao`,
      name: SITE_NAME,
      url: SITE_URL,
      logo: `${SITE_URL}/apple-icon.png`,
      description: SITE_DESCRIPTION,
    },
    {
      "@type": "WebSite",
      "@id": `${SITE_URL}/#site`,
      url: SITE_URL,
      name: SITE_NAME,
      inLanguage: "pt-BR",
      publisher: { "@id": `${SITE_URL}/#organizacao` },
    },
  ],
};

export default function Home() {
  return (
    <main id="conteudo">
      <Hero />
      <Manifesto />
      <NewArrivals />
      <PorMovimento />
      <PecaDestaque />
      <PausaRespiro />
      <ManifestoReveal />
      <Lookbook />
      <JsonLd data={dadosSite} />
    </main>
  );
}
