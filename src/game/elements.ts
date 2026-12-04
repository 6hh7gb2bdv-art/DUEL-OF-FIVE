export const ELEMENTS = [
  {
    id: "ignis",
    name: "Ignis",
    label: "Feu",
    color: "#FF7A1A",
    asset: "/assets/elements/ignis.webp",
  },
  {
    id: "aqua",
    name: "Aqua",
    label: "Eau",
    color: "#29B6F6",
    asset: "/assets/elements/aqua.webp",
  },
  {
    id: "terra",
    name: "Terra",
    label: "Terre",
    color: "#795548",
    asset: "/assets/elements/terra.webp",
  },
  {
    id: "fulgur",
    name: "Fulgur",
    label: "Foudre",
    color: "#8E44AD",
    asset: "/assets/elements/fulgur.webp",
  },
  {
    id: "sylva",
    name: "Sylva",
    label: "Nature",
    color: "#66BB6A",
    asset: "/assets/elements/sylva.webp",
  },
] as const;

export type ElementId = (typeof ELEMENTS)[number]["id"];
