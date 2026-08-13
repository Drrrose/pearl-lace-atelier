import productVeil from "@/assets/product-veil.jpg";
import productComb from "@/assets/product-hair-comb.jpg";
import productClutch from "@/assets/product-clutch.jpg";
import productEarrings from "@/assets/product-earrings.jpg";
import productGarter from "@/assets/product-garter.jpg";
import productChemise from "@/assets/product-chemise.jpg";
import categoryBeaded from "@/assets/category-beaded.jpg";
import categoryBridal from "@/assets/category-bridal.jpg";
import categoryLingerie from "@/assets/category-lingerie.jpg";

export type Collection = "beaded" | "bridal" | "lingerie";

export type Product = {
  handle: string;
  title: string;
  collection: Collection;
  price: number;
  image: string;
  gallery: string[];
  tagline: string;
  description: string;
  details: string[];
  materials: string;
  atelierNote: string;
};

export const collections: Record<
  Collection,
  { title: string; subtitle: string; image: string; description: string }
> = {
  beaded: {
    title: "Beaded Accessories",
    subtitle: "Hand-threaded pearl & crystal",
    image: categoryBeaded,
    description:
      "Each piece is strung bead by bead on silk thread — freshwater pearls, hand-cut crystal and gilded findings, finished in our atelier.",
  },
  bridal: {
    title: "Bridal & Wedding",
    subtitle: "Veils, combs & heirlooms",
    image: categoryBridal,
    description:
      "Veils cut from French tulle, combs set with pearl clusters, keepsakes made to be worn once and kept forever.",
  },
  lingerie: {
    title: "Luxury Lingerie",
    subtitle: "Silk, Chantilly lace & satin",
    image: categoryLingerie,
    description:
      "Cut from washed silk and trimmed in Chantilly lace, sewn slowly in small runs, designed to feel like a second skin.",
  },
};

export const products: Product[] = [
  {
    handle: "celeste-cathedral-veil",
    title: "Céleste Cathedral Veil",
    collection: "bridal",
    price: 890,
    image: productVeil,
    gallery: [productVeil, categoryBridal],
    tagline: "Pearl-scattered French tulle, cathedral length",
    description:
      "Three metres of the finest ivory French tulle, its edge hand-scattered with freshwater pearls that catch the light as you move. Weighted to fall softly, never stiffly.",
    details: [
      "Cathedral length, 300cm drop",
      "Hand-sewn pearl edging",
      "Silk-covered comb attachment",
      "Made to order in 3–4 weeks",
    ],
    materials: "Ivory French tulle, freshwater pearls, silk thread",
    atelierNote: "Approximately 42 hours of hand-beading per veil.",
  },
  {
    handle: "perle-hair-comb",
    title: "Perle Bridal Comb",
    collection: "bridal",
    price: 245,
    image: productComb,
    gallery: [productComb, categoryBridal],
    tagline: "Clustered pearls on gilded brass",
    description:
      "A softly asymmetric spray of pearls and seed beads, wired by hand onto a gilded brass comb. Wears beautifully at the nape or above a low chignon.",
    details: [
      "9cm width",
      "Gold-plated brass comb",
      "Hand-wired pearl clusters",
      "Presented in a silk pouch",
    ],
    materials: "Freshwater pearls, glass seed beads, gold-plated brass",
    atelierNote: "Each comb is wired in a single sitting so the spray stays balanced.",
  },
  {
    handle: "lune-beaded-clutch",
    title: "Lune Beaded Clutch",
    collection: "beaded",
    price: 520,
    image: productClutch,
    gallery: [productClutch, categoryBeaded],
    tagline: "Fully hand-beaded evening clutch",
    description:
      "A rounded frame clutch covered entirely in pearls and iridescent seed beads, lined in blush silk with a slender detachable chain.",
    details: [
      "20 × 12cm",
      "Blush silk lining",
      "Detachable gilded chain",
      "Concealed clasp closure",
    ],
    materials: "Glass pearls, seed beads, silk satin lining",
    atelierNote: "Over 4,000 beads set by hand on each clutch.",
  },
  {
    handle: "aurore-pearl-drops",
    title: "Aurore Pearl Drops",
    collection: "beaded",
    price: 185,
    image: productEarrings,
    gallery: [productEarrings, categoryBeaded],
    tagline: "Cascading pearl and crystal earrings",
    description:
      "Clustered freshwater pearls and hand-cut crystal fall from a fine gold wire, finishing in a single elongated pearl drop. Weightless to wear.",
    details: ["6cm drop", "14k gold-filled wires", "Hand-wired clusters", "Sold as a pair"],
    materials: "Freshwater pearls, cut crystal, 14k gold-filled wire",
    atelierNote: "Pearls are matched by hand for lustre before wiring.",
  },
  {
    handle: "amelie-silk-garter",
    title: "Amélie Silk Garter",
    collection: "bridal",
    price: 95,
    image: productGarter,
    gallery: [productGarter, categoryLingerie],
    tagline: "Blush silk with Chantilly lace",
    description:
      "Gathered blush silk edged in Chantilly lace, finished with a hand-tied satin bow and a single pearl. A quiet, keepable something.",
    details: ["One size, stretch silk band", "Hand-tied satin bow", "Single freshwater pearl"],
    materials: "Washed silk, Chantilly lace, satin ribbon",
    atelierNote: "Sewn entirely by hand so the lace never puckers.",
  },
  {
    handle: "seraphine-silk-chemise",
    title: "Séraphine Silk Chemise",
    collection: "lingerie",
    price: 340,
    image: productChemise,
    gallery: [productChemise, categoryLingerie],
    tagline: "Bias-cut silk, French lace trim",
    description:
      "Cut on the bias from heavy washed silk so it skims rather than clings, with French lace at the bust and hem and adjustable silk straps.",
    details: ["Bias-cut, mid-thigh length", "Adjustable silk straps", "Sizes XS–XL", "Hand wash"],
    materials: "19mm washed silk, French Chantilly lace",
    atelierNote: "Each panel is cut singly to keep the bias true.",
  },
];

export function getProduct(handle: string) {
  return products.find((p) => p.handle === handle);
}

export function productsByCollection(collection: Collection) {
  return products.filter((p) => p.collection === collection);
}

export function formatPrice(value: number) {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    minimumFractionDigits: 0,
  }).format(value);
}
