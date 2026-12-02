// scripts/converter-imagens.mjs
// Uso: node scripts/converter-imagens.mjs
import sharp from "sharp";
import { mkdir, readdir, readFile, stat } from "node:fs/promises";
import path from "node:path";

const ROOT = process.cwd();
const IN_PRODUTOS = path.join(ROOT, "originais/produtos");
const IN_HERO = path.join(ROOT, "originais/hero");
const OUT_PRODUTOS = path.join(ROOT, "imagens-prontas/produtos");
const OUT_HERO = path.join(ROOT, "src/assets/hero");

const PRODUTO_LARGURA = 1200;
const PRODUTO_QUALIDADE = 82;
const HERO_QUALIDADE = 80;

// Lê a cor "bone" do globals.css, para o fundo das fotos casar com o site
async function lerCorBone() {
  const css = await readFile(path.join(ROOT, "src/app/globals.css"), "utf8");
  const match = css.match(/--(?:color-)?bone\s*:\s*(#[0-9a-fA-F]{6})/);
  if (!match) {
    throw new Error("Não achei a cor 'bone' (formato #RRGGBB) no globals.css");
  }
  const hex = match[1];
  return { hex, rgb: [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16)) };
}

// Média da cor em 4 blocos pequenos, um em cada canto (onde só há fundo)
async function amostrarFundo(arquivo) {
  // Pixels brutos da imagem inteira, sempre 3 canais (RGB)
  const { data, info } = await sharp(arquivo)
    .removeAlpha()
    .raw()
    .toBuffer({ resolveWithObject: true });
  const { width, height, channels } = info;

  const bloco = 40;
  const margem = 12;
  const pontos = [
    [margem, margem],
    [width - bloco - margem, margem],
    [margem, height - bloco - margem],
    [width - bloco - margem, height - bloco - margem],
  ];

  const soma = [0, 0, 0];
  let total = 0;
  for (const [left, top] of pontos) {
    for (let y = top; y < top + bloco; y++) {
      for (let x = left; x < left + bloco; x++) {
        const i = (y * width + x) * channels;
        soma[0] += data[i];
        soma[1] += data[i + 1];
        soma[2] += data[i + 2];
        total++;
      }
    }
  }
  return soma.map((s) => s / total);
}

const fmt = (rgb) => rgb.map((v) => Math.round(v)).join(",");
const kb = async (arquivo) =>
  `${Math.round((await stat(arquivo)).size / 1024)} KB`;

async function converterProdutos(bone) {
  await mkdir(OUT_PRODUTOS, { recursive: true });
  const arquivos = (await readdir(IN_PRODUTOS)).filter((f) =>
    f.endsWith(".png"),
  );

  console.log(`\nProdutos (fundo alvo ${bone.hex} = ${fmt(bone.rgb)})`);
  for (const nome of arquivos) {
    const entrada = path.join(IN_PRODUTOS, nome);
    const saida = path.join(OUT_PRODUTOS, nome.replace(/\.png$/, ".webp"));

    const fundo = await amostrarFundo(entrada);
    // Ganho por canal, com limite de ±15% para nunca estragar a foto
    const ganho = fundo.map((v, i) =>
      Math.min(1.15, Math.max(0.85, bone.rgb[i] / v)),
    );

    await sharp(entrada)
      .linear(ganho, [0, 0, 0])
      .resize({ width: PRODUTO_LARGURA })
      .webp({ quality: PRODUTO_QUALIDADE, effort: 5 })
      .toFile(saida);

    console.log(
      `  ${path.basename(saida).padEnd(30)} fundo ${fmt(fundo).padEnd(12)} -> ${fmt(bone.rgb)}   ${await kb(saida)}`,
    );
  }
}

async function converterHeroes() {
  await mkdir(OUT_HERO, { recursive: true });
  const arquivos = (await readdir(IN_HERO)).filter((f) => f.endsWith(".png"));

  console.log("\nHeroes");
  for (const nome of arquivos) {
    const entrada = path.join(IN_HERO, nome);
    const saida = path.join(OUT_HERO, nome.replace(/\.png$/, ".webp"));

    await sharp(entrada)
      .webp({ quality: HERO_QUALIDADE, effort: 6 })
      .toFile(saida);

    console.log(`  ${path.basename(saida).padEnd(30)} ${await kb(saida)}`);
  }
}

const bone = await lerCorBone();
await converterProdutos(bone);
await converterHeroes();
console.log("\nPronto.");
