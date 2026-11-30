import { paths, type Locale } from "./portfolio";

export const defaultPalette = {
  id: "fig-glacier",
  name: "Fig & Glacier",
} as const;

export const alternatePalettes = [
  { id: "espresso-club", name: "Espresso Club" },
  { id: "olive-theory", name: "Olive Theory" },
] as const;

export const paletteOptions = [defaultPalette, ...alternatePalettes] as const;
export type PaletteId = (typeof paletteOptions)[number]["id"];

export function palettePath(
  locale: Locale,
  palette: PaletteId,
  anchor = "inicio",
) {
  const path =
    palette === defaultPalette.id
      ? paths[locale]
      : `${paths[locale]}${palette}/`;
  return anchor === "inicio" ? path : `${path}#${anchor}`;
}
