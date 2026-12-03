import Image from "next/image";
import Link from "next/link";
import { Rail } from "@/components/ui/Rail";
import regata from "@/assets/home/lookbook-regata.webp";
import mangaLonga from "@/assets/home/lookbook-manga-longa.webp";
import jogger from "@/assets/home/lookbook-jogger.webp";
import touca from "@/assets/home/lookbook-touca.webp";
import bone from "@/assets/home/lookbook-bone.webp";
import pochete from "@/assets/home/lookbook-pochete.webp";

const LOOKS = [
  {
    handle: "regata-ar",
    nome: "Regata Ar",
    imagem: regata,
    alt: "Mulher se alongando com os braços para o alto numa trilha ao pôr do sol, vestindo a Regata Ar bone e short preto",
  },
  {
    handle: "manga-longa-trilha",
    nome: "Manga Longa Trilha",
    imagem: mangaLonga,
    alt: "Mulher ajoelhada amarrando o tênis na trilha, vestindo a Manga Longa Trilha na cor bone",
  },
  {
    handle: "jogger-calma",
    nome: "Jogger Calma",
    imagem: jogger,
    alt: "Mulher caminhando de frente com as mãos nos bolsos da Jogger Calma pedra e manga longa bone",
  },
  {
    handle: "touca-nevoa",
    nome: "Touca Névoa",
    imagem: touca,
    alt: "Retrato de perfil de mulher com a Touca Névoa bone, em manhã de neblina à beira-mar",
  },
  {
    handle: "bone-sinal",
    nome: "Boné Sinal",
    imagem: bone,
    alt: "Mulher de perfil usando o Boné Sinal laranja contra o pôr do sol",
  },
  {
    handle: "pochete-trilho",
    nome: "Pochete Trilho",
    imagem: pochete,
    alt: "Mulher ajustando a Pochete Trilho preta na cintura enquanto caminha pela trilha",
  },
];

export function Lookbook() {
  return (
    <section
      aria-labelledby="lookbook-titulo"
      className="pb-12 pt-12 md:pb-16 md:pt-16"
    >
      <div className="mb-10 px-4 md:px-8">
        <p className="font-mono text-label uppercase tracking-widest text-muted">
          ( Lookbook )
        </p>
        <h2
          id="lookbook-titulo"
          className="mt-3 font-display text-h1 leading-[0.9] tracking-tight"
        >
          Luz de <em className="font-serif font-normal">fim de tarde</em>
        </h2>
      </div>

      <Rail label="Lookbook">
        {LOOKS.map((look, i) => (
          <li
            key={look.handle}
            className="w-[72vw] shrink-0 snap-start sm:w-[44vw] md:w-[28vw] lg:w-[22vw]"
          >
            <figure>
              <div className="relative aspect-[3/4] overflow-hidden bg-ink/[0.06]">
                <Image
                  src={look.imagem}
                  alt={look.alt}
                  fill
                  sizes="(min-width: 1024px) 22vw, (min-width: 768px) 28vw, 72vw"
                  className="object-cover"
                />
              </div>
              <figcaption className="mt-3 flex items-baseline justify-between gap-4">
                <span
                  aria-hidden
                  className="font-mono text-label tracking-widest text-muted"
                >
                  0{i + 1}
                </span>
                <Link
                  href={`/produto/${look.handle}`}
                  className="inline-flex min-h-11 items-center font-mono text-label uppercase tracking-widest underline-offset-4 hover:underline"
                >
                  {look.nome} →
                </Link>
              </figcaption>
            </figure>
          </li>
        ))}
      </Rail>
    </section>
  );
}
