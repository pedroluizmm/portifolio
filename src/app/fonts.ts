import localFont from "next/font/local";

/*
 * Fontes hospedadas junto ao site, a partir dos pacotes Fontsource.
 * O next/font faz o preload e gera um fallback com métricas ajustadas,
 * o que evita salto de layout quando a fonte termina de carregar.
 */

/** Instrument Sans: títulos, interface e corpo de texto (pesos 400–700, largura 75–100%). */
export const instrumentSans = localFont({
  src: "../../node_modules/@fontsource-variable/instrument-sans/files/instrument-sans-latin-standard-normal.woff2",
  weight: "400 700",
  style: "normal",
  display: "swap",
  variable: "--font-instrument-sans",
  declarations: [{ prop: "font-stretch", value: "75% 100%" }],
  fallback: ["Arial", "sans-serif"],
});

/** Instrument Serif: o contraponto editorial em itálico e nas frases de destaque. */
export const instrumentSerif = localFont({
  src: [
    {
      path: "../../node_modules/@fontsource/instrument-serif/files/instrument-serif-latin-400-normal.woff2",
      style: "normal",
      weight: "400",
    },
    {
      path: "../../node_modules/@fontsource/instrument-serif/files/instrument-serif-latin-400-italic.woff2",
      style: "italic",
      weight: "400",
    },
  ],
  display: "swap",
  variable: "--font-instrument-serif",
  fallback: ["Georgia", "serif"],
});
