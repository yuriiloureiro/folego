import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Fôlego",
    short_name: "Fôlego",
    description:
      "Roupas simples para correr, treinar e descansar no próprio ritmo.",
    start_url: "/",
    display: "standalone",
    background_color: "#EBE8DE",
    theme_color: "#EBE8DE",
    icons: [{ src: "/icon.svg", sizes: "any", type: "image/svg+xml" }],
  };
}
