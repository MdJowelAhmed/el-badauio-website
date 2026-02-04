export type CardItem = { id: string; title: string; image?: string };


export const elements = [
  "Walls",
  "Ceilings",
  "Doors",
  "Windows",
  "Ground",
  "Others",
];

export const services = [
  { id: "sv-paint", label: "Painting only" },
  { id: "sv-full", label: "Filling + coating + painting" },
];
