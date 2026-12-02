import { Hero } from "@/components/sections/Hero";
import { Manifesto } from "@/components/sections/Manifesto";
import { NewArrivals } from "@/components/sections/NewArrivals";

export default function Home() {
  return (
    <main id="conteudo">
      <Hero />
      <Manifesto />
      <NewArrivals />
    </main>
  );
}
