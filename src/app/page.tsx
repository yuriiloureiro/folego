import { Hero } from "@/components/sections/Hero";
import { Manifesto } from "@/components/sections/Manifesto";
import { NewArrivals } from "@/components/sections/NewArrivals";
import PorMovimento from "@/components/sections/PorMovimento";
import ManifestoReveal from "@/components/sections/ManifestoReveal";
import { PausaRespiro } from "@/components/sections/PausaRespiro";
import { PecaDestaque } from "@/components/sections/PecaDestaque";
import { Lookbook } from "@/components/sections/Lookbook";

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
    </main>
  );
}
