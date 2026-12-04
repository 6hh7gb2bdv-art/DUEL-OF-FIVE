export const ELEMENTS = [
  {
    id: "ignis",
    name: "Ignis",
    label: "Feu",
    color: "#f47718",
    asset: "/assets/mascot-ignis.webp",
  },
  {
    id: "aqua",
    name: "Aqua",
    label: "Eau",
    color: "#32b9e8",
    asset: "/assets/mascot-aqua.webp",
  },
  {
    id: "terra",
    name: "Terra",
    label: "Terre",
    color: "#92715b",
    asset: "/assets/mascot-terra.webp",
  },
  {
    id: "fulgur",
    name: "Fulgur",
    label: "Foudre",
    color: "#8b55d7",
    asset: "/assets/mascot-fulgur.webp",
  },
  {
    id: "sylva",
    name: "Sylva",
    label: "Nature",
    color: "#58a96d",
    asset: "/assets/mascot-sylva.webp",
  },
] as const;

export type ElementId = (typeof ELEMENTS)[number]["id"];
