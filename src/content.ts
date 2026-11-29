export const sizes = [
  { id: "375", label: "375 ml", detail: "The smaller bottle, easier to carry." },
  { id: "750", label: "750 ml", detail: "The signature bottle. 40% alc/vol." },
  { id: "1140", label: "1.14 L", detail: "The larger format, for a full table." },
] as const;

export type SizeId = (typeof sizes)[number]["id"];

export const places = [
  {
    id: "nb",
    name: "New Brunswick",
    where: "Alcool NB Liquor",
    note: "Home province. Also available at ANBL.",
  },
  {
    id: "pei",
    name: "Prince Edward Island",
    where: "PEI Liquor",
    note: "Also available at PEI Liquor, including the larger format.",
  },
  {
    id: "ns",
    name: "Nova Scotia",
    where: "Nova Scotia Liquor Corporation",
    note: "Also available at the Nova Scotia Liquor Corporation.",
  },
  {
    id: "else",
    name: "Elsewhere",
    where: "Your liquor board",
    note: "Also available at government liquor stores. If it is not on the shelf, ask your provincial board.",
  },
] as const;

export type PlaceId = (typeof places)[number]["id"];

export type Mixer = "neat" | "soda" | "ginger" | "cranberry" | "vermouth";
export type Garnish = "lemon" | "lime" | "olive" | "none";
export type Measure = 45 | 60;

export const serves = [
  {
    id: "highball",
    name: "Arctic Highball",
    image: "/media/highball.jpg",
    alt: "A tall glass of vodka soda with a lemon peel and a clear cube of ice",
    line: "The cleanest way to taste the corn.",
    mixer: "soda" as Mixer,
    ml: 45 as Measure,
    garnish: "lemon" as Garnish,
  },
  {
    id: "coupe",
    name: "Polar Coupe",
    image: "/media/coupe.jpg",
    alt: "A frosted coupe of clear vodka with a lemon twist",
    line: "Stirred until the glass frosts.",
    mixer: "vermouth" as Mixer,
    ml: 60 as Measure,
    garnish: "lemon" as Garnish,
  },
  {
    id: "mule",
    name: "Glacial Mule",
    image: "/media/mule.jpg",
    alt: "A copper mug of vodka and ginger with a lime wedge",
    line: "Copper, lime, and a cold bite.",
    mixer: "ginger" as Mixer,
    ml: 45 as Measure,
    garnish: "lime" as Garnish,
  },
];

export const mixers: { id: Mixer; label: string }[] = [
  { id: "neat", label: "Neat" },
  { id: "soda", label: "Soda" },
  { id: "ginger", label: "Ginger" },
  { id: "cranberry", label: "Cranberry" },
  { id: "vermouth", label: "Vermouth" },
];

export const garnishes: { id: Garnish; label: string }[] = [
  { id: "lemon", label: "Lemon" },
  { id: "lime", label: "Lime" },
  { id: "olive", label: "Olive" },
  { id: "none", label: "None" },
];

export function serveTitle(mixer: Mixer, ml: Measure) {
  if (mixer === "soda") return "Arctic Highball";
  if (mixer === "ginger") return "Glacial Mule";
  if (mixer === "vermouth") return "Polar Coupe";
  if (mixer === "cranberry") return "Fox Tail";
  return ml === 60 ? "Frozen Measure" : "On the Rocks";
}

export function serveSteps(mixer: Mixer, ml: Measure, garnish: Garnish) {
  const steps = [`${ml} ml Snowfox, from the freezer if you can`];
  if (mixer === "soda") steps.push("Top with cold soda water");
  if (mixer === "ginger") steps.push("Top with ginger beer");
  if (mixer === "cranberry") steps.push("A short pour of cranberry");
  if (mixer === "vermouth") steps.push("10 ml dry vermouth, stirred over ice");
  if (mixer === "neat" && ml === 60) steps.push("Serve up, in a chilled coupe");
  if (mixer === "neat" && ml === 45) steps.push("One large cube, in a rocks glass");
  if (garnish === "lemon") steps.push("Express a lemon peel over the top");
  if (garnish === "lime") steps.push("A fresh lime wedge");
  if (garnish === "olive") steps.push("A single olive");
  return steps;
}

export function serveGlass(mixer: Mixer, ml: Measure) {
  if (mixer === "ginger") return "Copper mug";
  if (mixer === "vermouth" || (mixer === "neat" && ml === 60)) return "Chilled coupe";
  if (mixer === "neat") return "Rocks glass";
  return "Tall highball";
}
