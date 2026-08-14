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

import type { Locale } from "@/i18n";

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
  ar: {
    title: string;
    tagline: string;
    description: string;
    details: string[];
    materials: string;
    atelierNote: string;
  };
};

export type LocalizedProduct = Omit<Product, "ar">;

export type CollectionMeta = {
  title: string;
  subtitle: string;
  image: string;
  description: string;
  ar: {
    title: string;
    subtitle: string;
    description: string;
  };
};

export type LocalizedCollection = Omit<CollectionMeta, "ar">;

export function localizeProduct(product: Product, locale: Locale): LocalizedProduct {
  if (locale === "ar") {
    const { ar, ...rest } = product;
    return { ...rest, ...ar };
  }
  const { ar: _ar, ...rest } = product;
  return rest;
}

export function localizeCollection(meta: CollectionMeta, locale: Locale): LocalizedCollection {
  if (locale === "ar") {
    const { ar, ...rest } = meta;
    return { ...rest, ...ar };
  }
  const { ar: _ar, ...rest } = meta;
  return rest;
}

export function localizeCollections(
  map: Record<Collection, CollectionMeta>,
  locale: Locale,
): Record<Collection, LocalizedCollection> {
  const out = {} as Record<Collection, LocalizedCollection>;
  for (const key of Object.keys(map) as Collection[]) {
    out[key] = localizeCollection(map[key], locale);
  }
  return out;
}

export const collections: Record<Collection, CollectionMeta> = {
  engagement: {
    title: "Engagement & Shabka Trays",
    subtitle: "Custom mirror trays, pearls & bows",
    image: productShabka,
    description:
      "Handcrafted engagement ring presentation trays (Shabka trays), mirror bases framed with freshwater pearls, preserved champagne flower wreaths, 3D silk butterflies, and gold engraved calligraphy.",
    ar: {
      title: "الخطوبة وصواني الشبكة",
      subtitle: "صواني مرايا مخصصة، لآلئ وشرائط",
      description:
        "صواني عرض خواتم الخطوبة المصنوعة يدويًا (صواني الشبكة)، قواعد مرايا مؤطرة بلآلئ المياه العذبة، أكاليل زهور شمبانيا محفوظة، فراشات حريرية ثلاثية الأبعاد، وحروف ذهبية محفورة.",
    },
  },
  bouquets: {
    title: "Beaded Flower Bouquets",
    subtitle: "Everlasting pearl & crystal floral art",
    image: productBouquet,
    description:
      "Artisanal bridal and engagement floral bouquets woven entirely from freshwater pearls, Swarovski crystals, and gilded gold wire work. Everlasting keepsakes that never fade.",
    ar: {
      title: "باقات الورد المطرزة (بوكيهات الورد)",
      subtitle: "فن زهري خالد من اللؤلؤ والكريستال",
      description:
        "باقات زفاف وخطوبة حرفية منسوجة بالكامل من لآلئ المياه العذبة وكريستالات سواروفسكي وأسلاك الذهب المطلية. مقتنيات خالدة لا تذبل أبدًا.",
    },
  },
  bags: {
    title: "Beaded Bags & Clutches",
    subtitle: "Freshwater pearl purses & crystal clutches",
    image: productBag,
    description:
      "Haute couture evening handbags and clutches meticulously hand-beaded with freshwater pearls, iridescent seed beads, and structured gold top handles.",
    ar: {
      title: "الحقائب والحقائب اليدوية المطرزة",
      subtitle: "حقائب لؤلؤية وحقائب كريستالية مسائية",
      description:
        "حقائب مسائية وحقائب يدوية راقية مطرزة بدقة بآلئ المياه العذبة وحبيبات متلألئة مع مقابض علوية ذهبية أنيقة.",
    },
  },
  accessories: {
    title: "Beaded Accessories & Jewelry",
    subtitle: "Pearl headpieces, combs & fans",
    image: productMirror,
    description:
      "Plush ostrich feather fans with crystal butterfly brooches, hand-wired pearl combs, headpieces, and cascading gold wire earrings.",
    ar: {
      title: "الإكسسوارات والمجوهرات المطرزة",
      subtitle: "عصابات لؤلؤية، أمشاط ومراوح",
      description:
        "مراوح من ريش النعام الفاخر مع بروش فراشة كريستالي، أمشاط لؤلؤية مطرزة يدويًا، عصابات، وأقراط متدلية من الأسلاك الذهبية.",
    },
  },
  lingerie: {
    title: "Luxury Homeware & Silk Lingerie",
    subtitle: "Washed silk chemises, lace & pearl decor",
    image: productFan,
    description:
      "Heavy washed silk chemises trimmed with French Chantilly lace alongside bespoke handcrafted pearl homeware accents and keepsake boxes.",
    ar: {
      title: "مستلزمات المنزل الفاخرة وملابس الحرير",
      subtitle: "فساتين نوم حريرية، دانتيل وديكورات لؤلؤية",
      description:
        "فساتين نوم من الحرير المغسول الثقيل مزينة بالدانتيل الفرنسي الشانتيلي، إلى جانب لمسات منزلية لؤلؤية يدوية وصناديق مقتنيات.",
    },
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
    ar: {
      title: "صينية شبكة خطوبة من اللؤلؤ بتصميم مخصص",
      tagline: "صينية مرآة للعرض مع إكليل لؤلؤ وقوس شريط حريري",
      description:
        "صينية عرض خاتم خطوبة فاخرة (صينية شبكة) تتميز بقرص مرآة محفور بالذهب محاط بصفوف من لآلئ المياه العذبة، وإكليل زهور شمبانيا مجفف، وفراشات ثلاثية الأبعاد رقيقة، وقوس حريري كريمي فاخر.",
      details: [
        "صينية مرآة دائرية بقطر 38 سم",
        "حدود لؤلؤية ثلاثية الصفوف",
        "قوس شريط حريري كريمي وفراشات ثلاثية الأبعاد",
        "حفر أسماء وتاريخ الخطوبة حسب الطلب",
      ],
      materials: "زجاج مرآة مشطوف، لآلئ مياه عذبة، زهور محفوظة، شريط حريري ساتان",
      atelierNote: "تُخصص كل صينية شبكة بأسماء وتاريخ خطوبتكم.",
    },
  },
  {
    handle: "seraphine-beaded-flower-bouquet",
    title: "Séraphine Beaded Pearl Floral Bouquet",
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
    ar: {
      title: "باقة سيرافين الوردية المطرزة (بوكيه ورد لؤلؤ)",
      tagline: "باقة ورد خالدة مطرزة يدويًا بآلئ المياه العذبة والكريستال",
      description:
        "باقة زهور فاخرة مصنوعة بالكامل يدويًا من لآلئ المياه العذبة وبتلات كريستال سواروفسكي وزهور أسلاك الذهب المطلية، تكتمل بشريط حريري وردي فاخر. مقتنى خالد للخطوبة والزفاف.",
      details: [
        "طول 35 سم وامتداد زهري 28 سم",
        "أكثر من 5,000 لؤلؤة وبلورة كريستال",
        "سيقان أسلاك ذهبية ملفوفة بشريط حريري وردي",
        "صندوق مقتنيات مخملي فاخر",
      ],
      materials: "لآلئ مياه عذبة، كريستال سواروفسكي، أسلاك ذهبية، شريط حريري وردي",
      atelierNote: "ما يقارب 60 ساعة من عمل الأسلاك اليدوي الدقيق لكل باقة.",
    },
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
    ar: {
      title: "حقيبة أوريليا الملكية باللؤلؤ والكريستال",
      tagline: "حقيبة لؤلؤية منسوجة بمقبض علوي ذهبي مطرز",
      description:
        "حقيبة مسائية فاخرة منسوجة يدويًا من عناقيد لآلئ المياه العذبة وقطرات اللؤلؤ وحبيبات الكريستال، بمقبض علوي ذهبي مقوس وإغلاق ذهبي مخفي.",
      details: [
        "24 × 16 × 8 سم",
        "مقبض علوي ذهبي مطرز",
        "بطانة حرير ساتان مع جيب داخلي",
        "شرابات لؤلؤية متدلية",
      ],
      materials: "لآلئ مياه عذبة، حبيبات كريستال زجاجية، حرير ساتان، إكسسوارات ذهبية مطلي",
      atelierNote: "تُخيط وتُنسج لوحة بلوحة في أتيليهنا.",
    },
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
    ar: {
      title: "مرآة الخطوبة الملكية باللؤلؤ والذهب",
      tagline: "مرآة مؤطرة باللؤلؤ مع ورود خزفية ثلاثية الأبعاد وحروف ذهبية",
      description:
        "مرآة خطوبة يدوية مزينة بإطار مزدوج من لآلئ المياه العذبة الأصيلة وورود خزفية بيضاء ثلاثية الأبعاد ولمسات من ورق الذهب وحروف ذهبية دقيقة. تُقدَّم على مخمل فاخر ناعم.",
      details: [
        "طول 32 سم ولوحة مرآة 16 سم",
        "لآلئ مياه عذبة وزهور خزفية مرصعة يدويًا",
        "حروف ذهبية مخصصة",
        "تُقدَّم في علبة مخملية مبطنة بالحرير",
      ],
      materials: "لآلئ مياه عذبة، زهور خزفية، ورق ذهب 24 قيراط، مرآة زجاجية بصرية",
      atelierNote: "أكثر من 24 ساعة من التطريز والتذهيب الدقيق.",
    },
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
    ar: {
      title: "صينية خواتم الهلال من الكوارتز اللازوردي واللؤلؤ",
      tagline: "صينية خواتم هلالية من الجيود اللازوردي مع صحن لؤلؤي",
      description:
        "صينية خواتم خطوبة هلالية مذهلة مصنوعة من اللازورد الخام وبلورات الكوارتز الأبيض، بلمسات من ورق الذهب السائل 24 قيراط وصحن حلزوني مرصع باللؤلؤ.",
      details: [
        "تصميم جيود هلالي بطول 35 سم",
        "حواف مذهبة بورق ذهب 24 قيراط",
        "صحن صدفة حقيقي بآلئ المياه العذبة",
        "ترصيع مرآة بحروف ذهبية مخصصة",
      ],
      materials: "لازورد، جيود كوارتز شفاف، ورق ذهب سائل، لآلئ مياه عذبة، مرآة بصرية",
      atelierNote: "تُنتقى بلورات الجيود الطبيعية وتُثبت في ورق الذهب يدويًا.",
    },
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
    ar: {
      title: "مروحة سيرافينا بريش النعام للخطوبة",
      tagline: "ريش نعام أبيض مع بروش فراشة كريستالي وشرابات",
      description:
        "مروحة زفاف وخطوبة فاخرة مكونة من طبقات ريش النعام الأبيض الناعم، مع فراشة كريستال سواروفسكي ولؤلؤ في المنتصف وشرابات رينستون متدلية.",
      details: [
        "امتداد ريش 45 سم",
        "بروش فراشة من كريستال سواروفسكي واللؤلؤ",
        "شرابات كريستالية متدلية",
        "مقبض ملفوف بشريط حريري فاخر",
      ],
      materials: "ريش نعام أبيض طبيعي، كريستال سواروفسكي، لآلئ مياه عذبة، تغليف حريري",
      atelierNote: "تُنتقى الريشات لتحقيق أقصى امتلاء وحركة ناعمة.",
    },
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
    ar: {
      title: "مشط الشعر باللؤلؤ والكريستال",
      tagline: "عناقيد لؤلؤية على نحاس مذهّب",
      description:
        "رشة غير متماثلة وناعمة من اللؤلؤ وحبيبات الخرز، مثبتة يدويًا على مشط نحاسي مذهّب. يرتديه بشكل جميل في مؤخرة الرقبة أو فوق كعكة منخفضة.",
      details: [
        "عرض 9 سم",
        "مشط نحاسي مطلي بالذهب",
        "عناقيد لؤلؤ مطرزة يدويًا",
        "يُقدَّم في كيس حريري",
      ],
      materials: "لآلئ مياه عذبة، حبيبات زجاجية، نحاس مطلي بالذهب",
      atelierNote: "يُثبت كل مشط في جلسة واحدة ليبقى الرش متوازنًا.",
    },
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
    ar: {
      title: "فستان نوم سيرافين الحريري بالدانتيل",
      tagline: "حرير مقصوص بشكل مائل، دانتيل فرنسي",
      description:
        "مقصوص بزاوية مائلة من الحرير المغسول الثقيل ليلامس الجسم بلطف بدل التصاقه، مع دانتيل فرنسي عند الصدر والحاشية وأشرطة حريرية قابلة للتعديل.",
      details: [
        "قصّ مائل يصل إلى منتصف الفخذ",
        "أشرطة حريرية قابلة للتعديل",
        "مقاسات XS–XL",
        "غسيل يدوي",
      ],
      materials: "حرير مغسول 19مم، دانتيل شانتيلي فرنسي",
      atelierNote: "تُقص كل لوحة على حدة للحفاظ على دقة القص المائل.",
    },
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
    ar: {
      title: "رباط الساق الحريري أميلي بالدانتيل",
      tagline: "حرير وردي مع دانتيل شانتيلي",
      description:
        "حرير وردي مجمّع بحاشية من الدانتيل الشانتيلي، بقوس ساتان معقود يدويًا ولؤلؤة واحدة. شيء هادئ يمكن الاحتفاظ به.",
      details: ["مقاس واحد بشريط حريري مطاطي", "قوس ساتان معقود يدويًا", "لؤلؤة مياه عذبة واحدة"],
      materials: "حرير مغسول، دانتيل شانتيلي، شريط ساتان",
      atelierNote: "يُخيط بالكامل يدويًا حتى لا يتجعد الدانتيل أبدًا.",
    },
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
