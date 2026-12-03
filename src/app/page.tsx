import { Hero } from "@/components/sections/Hero";
import { Manifesto } from "@/components/sections/Manifesto";
import { NewArrivals } from "@/components/sections/NewArrivals";
import PorMovimento from "@/components/sections/PorMovimento";
import ManifestoReveal from "@/components/sections/ManifestoReveal";
import { PausaRespiro } from "@/components/sections/PausaRespiro";

export default function Home() {
  return (
    <main id="conteudo">
      <Hero />
      <Manifesto />
      <NewArrivals />
      <PorMovimento />
      <PausaRespiro />
      <ManifestoReveal />
    </main>
  );
}
