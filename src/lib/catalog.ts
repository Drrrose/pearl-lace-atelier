import productMirrorRaw from "@/assets/engagement-mirror.jpg";
import productFanRaw from "@/assets/engagement-fan.jpg";
import productShabkaRaw from "@/assets/engagement-shabka-tray.jpg";
import productGeodeRaw from "@/assets/engagement-geode-tray.jpg";
import productBouquetRaw from "@/assets/beaded-bouquet.jpg";
import productBagRaw from "@/assets/beaded-bag.jpg";
import productCraftRaw from "@/assets/engagement-craft.jpg";
import productHeroRaw from "@/assets/hero-editorial.jpg";
import productGarterRaw from "@/assets/product-garter.jpg";
import productChemiseRaw from "@/assets/product-chemise.jpg";

const productMirror: string = productMirrorRaw.src;
const productFan: string = productFanRaw.src;
const productShabka: string = productShabkaRaw.src;
const productGeode: string = productGeodeRaw.src;
const productBouquet: string = productBouquetRaw.src;
const productBag: string = productBagRaw.src;
const productCraft: string = productCraftRaw.src;
const productHero: string = productHeroRaw.src;
const productGarter: string = productGarterRaw.src;
const productChemise: string = productChemiseRaw.src;

export type Collection = "engagement" | "bouquets" | "bags" | "accessories" | "lingerie";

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
  engagement: {
    title: "Engagement & Shabka Trays",
    subtitle: "Custom mirror trays, pearls & bows",
    image: productShabka,
    description:
      "Handcrafted engagement ring presentation trays (Shabka trays), mirror bases framed with freshwater pearls, preserved champagne flower wreaths, 3D silk butterflies, and gold engraved calligraphy.",
  },
  bouquets: {
    title: "Beaded Flower Bouquets (بوكيهات الورد)",
    subtitle: "Everlasting pearl & crystal floral art",
    image: productBouquet,
    description:
      "Artisanal bridal and engagement floral bouquets woven entirely from freshwater pearls, Swarovski crystals, and gilded gold wire work. Everlasting keepsakes that never fade.",
  },
  bags: {
    title: "Beaded Bags & Clutches",
    subtitle: "Freshwater pearl purses & crystal clutches",
    image: productBag,
    description:
      "Haute couture evening handbags and clutches meticulously hand-beaded with freshwater pearls, iridescent seed beads, and structured gold top handles.",
  },
  accessories: {
    title: "Beaded Accessories & Jewelry",
    subtitle: "Pearl headpieces, combs & fans",
    image: productMirror,
    description:
      "Plush ostrich feather fans with crystal butterfly brooches, hand-wired pearl combs, headpieces, and cascading gold wire earrings.",
  },
  lingerie: {
    title: "Luxury Homeware & Silk Lingerie",
    subtitle: "Washed silk chemises, lace & pearl decor",
    image: productFan,
    description:
      "Heavy washed silk chemises trimmed with French Chantilly lace alongside bespoke handcrafted pearl homeware accents and keepsake boxes.",
  },
};

export const products: Product[] = [
  {
    handle: "bespoke-shabka-engagement-tray",
    title: "Bespoke Shabka Pearl Engagement Tray",
    collection: "engagement",
    price: 490,
    image: productShabka,
    gallery: [productShabka, productMirror],
    tagline: "Mirror presentation tray with pearl wreath & silk satin bow",
    description:
      "An opulent engagement ring presentation tray (Shabka tray) featuring a gold-engraved mirror disc wrapped in freshwater pearl rows, dried champagne floral wreath, delicate 3D butterflies, and a luscious cream silk bow.",
    details: [
      "38cm diameter round mirror tray",
      "Triple row freshwater pearl border",
      "Cream silk satin bow & 3D butterflies",
      "Custom names and engagement date engraving",
    ],
    materials:
      "Beveled mirror glass, freshwater pearls, preserved baby's breath, silk satin ribbon",
    atelierNote: "Each Shabka tray is customized with your names and engagement date.",
  },
  {
    handle: "seraphine-beaded-flower-bouquet",
    title: "Séraphine Beaded Pearl Floral Bouquet (بوكيه ورد لؤلؤ)",
    collection: "bouquets",
    price: 650,
    image: productBouquet,
    gallery: [productBouquet, productMirror],
    tagline: "Everlasting hand-beaded rose bouquet with freshwater pearls & crystals",
    description:
      "An exquisite luxury floral bouquet handcrafted entirely from freshwater pearls, Swarovski crystal petals, and gilded gold wire flowers, finished with a luscious blush silk ribbon. An everlasting heirloom for engagements and weddings.",
    details: [
      "35cm length, 28cm floral span",
      "Over 5,000 freshwater pearls & crystals",
      "Gilded gold wire stems with blush silk satin wrap",
      "Custom luxury keepsake velvet box presentation",
    ],
    materials: "Freshwater pearls, Swarovski crystals, gold wire, blush silk satin ribbon",
    atelierNote: "Approximately 60 hours of painstaking hand wirework per bouquet.",
  },
  {
    handle: "aurelia-pearl-handbag",
    title: "Aurélia Royal Pearl & Crystal Handbag",
    collection: "bags",
    price: 580,
    image: productBag,
    gallery: [productBag, productCraft],
    tagline: "Woven pearl handbag with structured gold beaded top handle",
    description:
      "A showstopping luxury evening handbag hand-woven from clustered freshwater pearls, teardrop pearl drops, and crystal seed beads, featuring a structured gold-beaded arch handle and concealed gold clasp.",
    details: [
      "24 × 16 × 8cm",
      "Structured gold-beaded top handle",
      "Silk satin lining with interior pocket",
      "Hand-set pearl drop tassels",
    ],
    materials: "Freshwater pearls, glass crystal seed beads, silk satin, gold-plated hardware",
    atelierNote: "Hand-strung and woven panel by panel in our atelier.",
  },
  {
    handle: "royal-pearl-engagement-mirror",
    title: "Royal Pearl & Gold Engagement Mirror",
    collection: "engagement",
    price: 380,
    image: productMirror,
    gallery: [productMirror, productShabka],
    tagline: "Pearl-rimmed mirror with 3D porcelain roses & gold calligraphy",
    description:
      "An artisan handheld engagement mirror adorned with a double rim of genuine freshwater pearls, 3D porcelain white roses, gold leaf accents, and fine gold calligraphy. Presented on soft plush velvet.",
    details: [
      "32cm length, 16cm mirror plate",
      "Hand-set freshwater pearls & porcelain flowers",
      "Custom gold calligraphy inscription",
      "Presented in an atelier silk-lined velvet box",
    ],
    materials: "Freshwater pearls, porcelain florals, 24k gold leaf, optic glass mirror",
    atelierNote: "Over 24 hours of precision hand-beading and gilding.",
  },
  {
    handle: "celestial-geode-ring-tray",
    title: "Celestial Lapis Quartz & Pearl Ring Tray",
    collection: "engagement",
    price: 520,
    image: productGeode,
    gallery: [productGeode, productShabka],
    tagline: "Lapis geode crescent moon tray with pearl scallop ring dish",
    description:
      "A showstopping crescent moon engagement ring tray crafted with raw lapis lazuli and white quartz geode crystals, finished with 24k liquid gold leaf gilding and a pearl-encrusted seashell ring dish.",
    details: [
      "35cm crescent moon geode layout",
      "Liquid 24k gold foil edge trim",
      "Real scallop shell ring dish with freshwater pearls",
      "Custom gold calligraphy mirror inlay",
    ],
    materials:
      "Lapis lazuli, clear quartz geode, liquid gold leaf, freshwater pearls, optic mirror",
    atelierNote: "Natural geode crystals are hand-curated and set in gold leaf.",
  },
  {
    handle: "seraphina-ostrich-feather-fan",
    title: "Séraphine Ostrich Feather Engagement Fan",
    collection: "accessories",
    price: 340,
    image: productFan,
    gallery: [productFan, productMirror],
    tagline: "White ostrich feathers with crystal butterfly brooch & tassels",
    description:
      "A luxury wedding & engagement feather fan layered with soft white ostrich feathers, featuring a hand-beaded Swarovski crystal & pearl butterfly center with dangling rhinestone tassel streamers.",
    details: [
      "45cm feather span",
      "Swarovski crystal & pearl butterfly brooch",
      "Cascading crystal tassel streamers",
      "Plush silk ribbon wrapped handle",
    ],
    materials: "Natural white ostrich feathers, Swarovski crystals, freshwater pearls, silk wrap",
    atelierNote: "Feathers are selected for maximum volume and soft movement.",
  },
  {
    handle: "perle-bridal-comb",
    title: "Perle Pearl & Crystal Hair Comb",
    collection: "accessories",
    price: 245,
    image: productHero,
    gallery: [productHero, productMirror],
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
    handle: "seraphine-silk-chemise",
    title: "Séraphine Silk & Lace Chemise",
    collection: "lingerie",
    price: 340,
    image: productChemise,
    gallery: [productChemise, productGarter],
    tagline: "Bias-cut silk, French Chantilly lace trim",
    description:
      "Cut on the bias from heavy washed silk so it skims rather than clings, with French Chantilly lace at the bust and hem and adjustable silk straps.",
    details: ["Bias-cut, mid-thigh length", "Adjustable silk straps", "Sizes XS–XL", "Hand wash"],
    materials: "19mm washed silk, French Chantilly lace",
    atelierNote: "Each panel is cut singly to keep the bias true.",
  },
  {
    handle: "amelie-silk-garter",
    title: "Amélie Silk Lace Garter",
    collection: "lingerie",
    price: 95,
    image: productGarter,
    gallery: [productGarter, productChemise],
    tagline: "Blush silk with Chantilly lace",
    description:
      "Gathered blush silk edged in Chantilly lace, finished with a hand-tied satin bow and a single freshwater pearl. A quiet, keepable something.",
    details: ["One size, stretch silk band", "Hand-tied satin bow", "Single freshwater pearl"],
    materials: "Washed silk, Chantilly lace, satin ribbon",
    atelierNote: "Sewn entirely by hand so the lace never puckers.",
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
