import sharp from "sharp";
import { readFile, writeFile } from "node:fs/promises";

// Imagem de compartilhamento 1200x630: recorta o hero ancorando no topo
// direito, para o rosto da modelo nunca ser cortado.
const og = await sharp("originais/hero/hero-desktop.png")
  .resize({ width: 1200, height: 630, fit: "cover", position: "right top" })
  .jpeg({ quality: 82, mozjpeg: true })
  .toBuffer();

// O Next usa estes nomes de arquivo para montar as metatags sozinho
await writeFile("src/app/opengraph-image.jpg", og);
await writeFile("src/app/twitter-image.jpg", og);

const alt =
  "Mulher caminhando em uma trilha à beira-mar ao pôr do sol, vestindo camiseta bege e short preto";
await writeFile("src/app/opengraph-image.alt.txt", alt);
await writeFile("src/app/twitter-image.alt.txt", alt);

// Ícone para a tela inicial do iPhone (180x180), feito a partir do icon.svg
const svg = await readFile("src/app/icon.svg");
await sharp(svg, { density: 384 })
  .resize(180, 180)
  .png()
  .toFile("src/app/apple-icon.png");

console.log("Imagens de SEO geradas.");
