// Datele echipamentelor, preluate din catalogul „Catalog de nebulizatoare profesionale” (decembrie 2026).
// Se actualizează manual când se schimbă catalogul: texte, specificații, prețuri și poze.
// Pozele sunt în public/assets/products/, decupate din catalog.
import type { StaticImageData } from "next/image";
import aerisProBlackImg from "../public/assets/products/aeris-pro-black-difuzor-parfum-comercial.webp";
import aerisProGoldImg from "../public/assets/products/aeris-pro-gold-difuzor-parfum-comercial.webp";
import aerisZenAlbImg from "../public/assets/products/aeris-zen-difuzor-parfum-podea-alb.webp";
import aerisZenNegruImg from "../public/assets/products/aeris-zen-difuzor-parfum-podea-negru.webp";
import aerisMaxAlbImg from "../public/assets/products/aeris-max-difuzor-parfum-spatii-mari-alb.webp";
import aerisMaxNegruImg from "../public/assets/products/aeris-max-difuzor-parfum-spatii-mari-negru.webp";
import enjoyMoodNegruImg from "../public/assets/products/enjoy-mood-3-difuzor-parfum-profesional-negru.webp";
import enjoyMoodAlbImg from "../public/assets/products/enjoy-mood-3-difuzor-parfum-profesional-alb.webp";
import aerisPrimeImg from "../public/assets/products/aeris-prime-difuzor-parfum-hvac.webp";
import aerisOneAlbImg from "../public/assets/products/aeris-one-difuzor-parfum-perete-alb.webp";
import aerisOneNegruImg from "../public/assets/products/aeris-one-difuzor-parfum-perete-negru.webp";
import aerisOasisHexImg from "../public/assets/products/aeris-oasis-hex-difuzor-parfum-inteligent.webp";
import aerisOneCompactImg from "../public/assets/products/aeris-one-compact-difuzor-parfum-casa.webp";
import aerisMiniImg from "../public/assets/products/aeris-mini-difuzor-parfum-birou-casa-masina.webp";
import aerisUltraImg from "../public/assets/products/aeris-ultra-sistem-parfumare-hvac.webp";
import bandAfaceriImg from "../public/assets/catalog/difuzoare-parfum-afaceri.webp";
import bandCasaImg from "../public/assets/catalog/difuzoare-parfum-casa.webp";
import bandSpatiiMariImg from "../public/assets/catalog/difuzoare-parfum-spatii-mari.webp";

export const productCategories = ["Afaceri", "Casă", "Spații mari"] as const;
export type ProductCategory = (typeof productCategories)[number];

// Secțiunile catalogului: titlul, subtitlul și fotografia de deschidere a fiecărei categorii
export const categoryInfo: Record<ProductCategory, { title: string; subtitle: string; image: { src: StaticImageData; alt: string } }> = {
  Afaceri: {
    title: "Produse pentru Afaceri",
    subtitle: "Soluții profesionale pentru hoteluri, retail, birouri și spații comerciale",
    image: { src: bandAfaceriImg, alt: "Difuzor de parfum hexagonal montat pe un perete din lemn, într-un hol de hotel" },
  },
  Casă: {
    title: "Produse pentru Casă",
    subtitle: "Eleganță și eficiență pentru spațiul dumneavoastră personal",
    image: { src: bandCasaImg, alt: "Living luminos cu masă de dining și canapea" },
  },
  "Spații mari": {
    title: "Produse pentru Spații Mari",
    subtitle: "Soluții eficiente pentru hoteluri, centre comerciale și clădiri de birouri",
    image: { src: bandSpatiiMariImg, alt: "Interiorul unui centru comercial cu mai multe etaje și acoperiș din sticlă" },
  },
};

export interface ProductImage {
  src: StaticImageData;
  alt: string;
  /** numele variantei de culoare, afișat în selector */
  variant?: string;
}

export interface ProductSpec {
  label: string;
  value: string;
}

export interface Product {
  slug: string;
  /** produsele din aceeași familie apar o singură dată în recomandări (ex. Aeris Pro Black / Gold) */
  family?: string;
  name: string;
  category: ProductCategory;
  subtitle: string;
  /** rezumat de 1–2 rânduri pentru listarea din catalog */
  teaser: string;
  description: string;
  /** preț în EUR; null = „Preț la cerere” */
  price: number | null;
  /** cele trei specificații cheie din listare */
  coverage: string;
  capacity: string;
  control?: string;
  /** acoperirea maximă în m² (m³ convertiți la 3 m înălțime), folosită pentru recomandări */
  coverageM2Max: number;
  specs: ProductSpec[];
  features: string[];
  images: ProductImage[];
  seo: { title: string; description: string };
}

export const products: Product[] = [
  // ——— Produse pentru Afaceri ———
  {
    slug: "aeris-pro-black",
    family: "aeris-pro",
    name: "Aeris Pro Black",
    category: "Afaceri",
    subtitle: "Difuzor comercial de mare acoperire",
    teaser: "Difuzor premium de podea, cu nebulizare twin-fluid și panou frontal din sticlă, pentru lobby-uri și spații de prezentare.",
    description:
      "Difuzor premium de podea, cu nebulizare twin-fluid și ventilator integrat, pentru o aromă uniformă, fără reziduuri. Rezervorul de 1.000 ml asigură o autonomie îndelungată, iar designul vertical cu panou frontal din sticlă se potrivește în lobby-uri și spații de prezentare.",
    price: 290,
    coverage: "până la 900 m² / 2.700 m³",
    capacity: "1.000 ml",
    control: "Bluetooth (Wi-Fi opțional)",
    coverageM2Max: 900,
    specs: [
      { label: "Acoperire", value: "până la 900 m² / 2.700 m³" },
      { label: "Capacitate", value: "1.000 ml" },
      { label: "Consum", value: "0,13–5,0 g/h" },
      { label: "Dimensiuni", value: "195 × 150 × 585 mm" },
      { label: "Greutate", value: "3,6 kg" },
      { label: "Alimentare", value: "DC 12 V, 11 W" },
      { label: "Material", value: "sticlă, oțel inoxidabil, PP" },
      { label: "Culori", value: "negru / auriu" },
      { label: "Control", value: "Bluetooth (Wi-Fi opțional)" },
    ],
    features: ["Panou frontal din sticlă", "Ventilator integrat", "Blocare de siguranță", "Programare orară", "Funcționare silențioasă"],
    images: [{ src: aerisProBlackImg, alt: "Difuzor de parfum Aeris Pro Black, turn vertical negru lângă un perete din lemn" }],
    seo: {
      title: "Aeris Pro Black – Difuzor de parfum comercial | Scentio Milano",
      description: "Aeris Pro Black: difuzor de parfum de podea pentru spații de până la 900 m², rezervor de 1.000 ml. Instalare și întreținere în Moldova.",
    },
  },
  {
    slug: "aeris-pro-gold",
    family: "aeris-pro",
    name: "Aeris Pro Gold",
    category: "Afaceri",
    subtitle: "Difuzor comercial de mare acoperire",
    teaser: "Aceeași performanță ca Aeris Pro Black, în finisaj auriu, pentru hoteluri, showroom-uri și spații premium.",
    description:
      "Aceeași performanță ca Aeris Pro Black, în finisaj auriu. Nebulizare twin-fluid cu ventilator integrat, rezervor de 1.000 ml și design vertical elegant, potrivit pentru hoteluri, showroom-uri și spații premium.",
    price: 290,
    coverage: "până la 900 m² / 2.700 m³",
    capacity: "1.000 ml",
    control: "Bluetooth (Wi-Fi opțional)",
    coverageM2Max: 900,
    specs: [
      { label: "Acoperire", value: "până la 900 m² / 2.700 m³" },
      { label: "Capacitate", value: "1.000 ml" },
      { label: "Consum", value: "0,13–5,0 g/h" },
      { label: "Dimensiuni", value: "195 × 150 × 585 mm" },
      { label: "Greutate", value: "3,6 kg" },
      { label: "Alimentare", value: "DC 12 V, 11 W" },
      { label: "Material", value: "sticlă, oțel inoxidabil, PP" },
      { label: "Culori", value: "auriu / negru" },
      { label: "Control", value: "Bluetooth (Wi-Fi opțional)" },
    ],
    features: ["Panou frontal din sticlă", "Ventilator integrat", "Blocare de siguranță", "Programare orară", "Funcționare silențioasă"],
    images: [{ src: aerisProGoldImg, alt: "Difuzor de parfum Aeris Pro Gold, turn vertical auriu lângă un perete din lemn" }],
    seo: {
      title: "Aeris Pro Gold – Difuzor de parfum comercial | Scentio Milano",
      description: "Aeris Pro Gold: difuzor de parfum de podea, finisaj auriu, pentru spații de până la 900 m², rezervor de 1.000 ml. Instalare în Moldova.",
    },
  },
  {
    slug: "aeris-zen-white",
    family: "aeris-zen",
    name: "Aeris Zen White",
    category: "Afaceri",
    subtitle: "Difuzor de podea pentru spații medii și mari",
    teaser: "Difuzor de podea cu design minimalist și rezervor de 900 ml, pentru hoteluri, showroom-uri, magazine și vile.",
    description:
      "Difuzor de podea cu design minimalist și rezervor de 900 ml, gândit pentru hoteluri, showroom-uri, magazine și vile. Nebulizarea fără apă distribuie parfumul uniform, iar lumina ambientală și semnalul sonor fac utilizarea zilnică simplă.",
    price: 280,
    coverage: "până la 450 m² / 1.370 m³",
    capacity: "900 ml",
    control: "Bluetooth",
    coverageM2Max: 450,
    specs: [
      { label: "Acoperire", value: "până la 450 m² / 1.370 m³" },
      { label: "Capacitate", value: "900 ml" },
      { label: "Consum", value: "0,07–2,36 g/h" },
      { label: "Dimensiuni", value: "135 × 135 × 362 mm" },
      { label: "Greutate", value: "1,69 kg" },
      { label: "Alimentare", value: "DC 12 V, 6,2 W" },
      { label: "Material", value: "plastic" },
      { label: "Culori", value: "alb / negru" },
      { label: "Control", value: "Bluetooth" },
    ],
    features: ["Capacitate mare", "Lumină ambientală", "Semnal sonor", "Înlocuire ușoară a flaconului"],
    images: [{ src: aerisZenAlbImg, alt: "Difuzor de parfum de podea Aeris Zen, alb, pe un postament din beton" }],
    seo: {
      title: "Aeris Zen White – Difuzor de parfum de podea | Scentio Milano",
      description: "Aeris Zen White: difuzor de parfum de podea, alb, pentru spații de până la 450 m², rezervor de 900 ml. Instalare și întreținere în Moldova.",
    },
  },
  {
    slug: "aeris-zen-black",
    family: "aeris-zen",
    name: "Aeris Zen Black",
    category: "Afaceri",
    subtitle: "Difuzor de podea pentru spații medii și mari",
    teaser: "Varianta neagră a modelului Aeris Zen, pentru interioare moderne și spații cu accente închise.",
    description:
      "Varianta neagră a modelului Aeris Zen, pentru interioare moderne și spații cu accente închise. Aceleași performanțe: rezervor de 900 ml, nebulizare fără apă, lumină ambientală și control prin Bluetooth.",
    price: 280,
    coverage: "până la 450 m² / 1.370 m³",
    capacity: "900 ml",
    control: "Bluetooth",
    coverageM2Max: 450,
    specs: [
      { label: "Acoperire", value: "până la 450 m² / 1.370 m³" },
      { label: "Capacitate", value: "900 ml" },
      { label: "Consum", value: "0,07–2,36 g/h" },
      { label: "Dimensiuni", value: "135 × 135 × 362 mm" },
      { label: "Greutate", value: "1,69 kg" },
      { label: "Alimentare", value: "DC 12 V, 6,2 W" },
      { label: "Material", value: "plastic" },
      { label: "Culori", value: "negru / alb" },
      { label: "Control", value: "Bluetooth" },
    ],
    features: ["Capacitate mare", "Lumină ambientală", "Semnal sonor", "Înlocuire ușoară a flaconului"],
    images: [{ src: aerisZenNegruImg, alt: "Difuzor de parfum de podea Aeris Zen, negru, pe un postament din beton" }],
    seo: {
      title: "Aeris Zen Black – Difuzor de parfum de podea | Scentio Milano",
      description: "Aeris Zen Black: difuzor de parfum de podea, negru, pentru spații de până la 450 m², rezervor de 900 ml. Instalare și întreținere în Moldova.",
    },
  },
  {
    slug: "aeris-max-white",
    family: "aeris-max",
    name: "Aeris Max White",
    category: "Afaceri",
    subtitle: "Difuzor comercial pentru spații mari",
    teaser: "Nebulizare twin-fluid, ecran tactil și aplicație Bluetooth, cu montaj pe perete, pe podea sau în HVAC.",
    description:
      "Aeris Max folosește nebulizare twin-fluid pentru o aromă rece, fină și uniformă, potrivită pentru lobby-uri, birouri, retail sau spa-uri. Rezervorul de 850 ml, ecranul tactil și aplicația Bluetooth permit reglarea intensității și programelor, cu montaj pe perete, pe podea sau în sistemul HVAC.",
    price: 249,
    coverage: "până la 2.500 m³",
    capacity: "850 ml",
    control: "ecran tactil + aplicație Bluetooth",
    coverageM2Max: 833,
    specs: [
      { label: "Acoperire", value: "până la 2.500 m³ (≈830 m² la 3 m înălțime)" },
      { label: "Capacitate", value: "850 ml" },
      { label: "Consum", value: "0,14–4,2 g/h" },
      { label: "Dimensiuni", value: "295 × 222 × 112 mm" },
      { label: "Greutate", value: "2,13 kg" },
      { label: "Alimentare", value: "DC 12 V, 12 W" },
      { label: "Material", value: "plastic anticoroziv" },
      { label: "Culori", value: "alb / negru" },
      { label: "Control", value: "ecran tactil + aplicație Bluetooth" },
    ],
    features: ["Blocare de siguranță", "Design modular", "Montaj perete / podea / HVAC"],
    images: [{ src: aerisMaxAlbImg, alt: "Difuzor de parfum Aeris Max, alb, pe un blat de marmură într-un living modern" }],
    seo: {
      title: "Aeris Max White – Difuzor de parfum | Scentio Milano",
      description: "Aeris Max White: difuzor de parfum alb cu ecran tactil, pentru spații de până la 2.500 m³, montaj pe perete, podea sau HVAC. Instalare în Moldova.",
    },
  },
  {
    slug: "aeris-max-black",
    family: "aeris-max",
    name: "Aeris Max Black",
    category: "Afaceri",
    subtitle: "Difuzor comercial pentru spații mari",
    teaser: "Varianta neagră, cu finisaj mat, a modelului Aeris Max, pentru interioare moderne.",
    description:
      "Varianta neagră, cu finisaj mat, a modelului Aeris Max, pentru interioare moderne și spații cu accente închise. Aceleași performanțe: nebulizare twin-fluid, rezervor de 850 ml, ecran tactil și aplicație Bluetooth, cu montaj pe perete, pe podea sau în sistemul HVAC.",
    price: 249,
    coverage: "până la 2.500 m³",
    capacity: "850 ml",
    control: "ecran tactil + aplicație Bluetooth",
    coverageM2Max: 833,
    specs: [
      { label: "Acoperire", value: "până la 2.500 m³ (≈830 m² la 3 m înălțime)" },
      { label: "Capacitate", value: "850 ml" },
      { label: "Consum", value: "0,14–4,2 g/h" },
      { label: "Dimensiuni", value: "295 × 222 × 112 mm" },
      { label: "Greutate", value: "2,13 kg" },
      { label: "Alimentare", value: "DC 12 V, 12 W" },
      { label: "Material", value: "plastic anticoroziv" },
      { label: "Culori", value: "negru / alb" },
      { label: "Control", value: "ecran tactil + aplicație Bluetooth" },
    ],
    features: ["Blocare de siguranță", "Design modular", "Montaj perete / podea / HVAC"],
    images: [{ src: aerisMaxNegruImg, alt: "Difuzor de parfum Aeris Max, negru mat, pe un blat de marmură într-un living modern" }],
    seo: {
      title: "Aeris Max Black – Difuzor de parfum | Scentio Milano",
      description: "Aeris Max Black: difuzor de parfum negru mat cu ecran tactil, pentru spații de până la 2.500 m³, montaj pe perete, podea sau HVAC. Instalare în Moldova.",
    },
  },
  {
    slug: "enjoy-mood-3-black",
    family: "enjoy-mood-3",
    name: "Enjoy Mood 3.0 Black",
    category: "Afaceri",
    subtitle: "Difuzor profesional compact",
    teaser: "Difuzor discret pentru spații comerciale mici și medii, controlat prin aplicație Bluetooth.",
    description:
      "Enjoy Mood 3.0 este un difuzor discret, potrivit pentru spații comerciale mici și medii. Se controlează prin aplicație Bluetooth și asigură o parfumare constantă pentru spații de până la 500 m³, cu montaj rapid și opțiuni flexibile.",
    price: 580,
    coverage: "până la 500 m³",
    capacity: "950 ml (flacon inclus)",
    control: "aplicație Bluetooth",
    coverageM2Max: 166,
    specs: [
      { label: "Acoperire", value: "până la 500 m³ (≈166 m² la 3 m înălțime)" },
      { label: "Capacitate", value: "950 ml (flacon inclus)" },
      { label: "Dimensiuni", value: "220 × 285 × 95 mm" },
      { label: "Greutate", value: "1,7 kg" },
      { label: "Alimentare", value: "100–240 V, 50/60 Hz" },
      { label: "Material", value: "plastic" },
      { label: "Culori", value: "negru / alb" },
      { label: "Control", value: "aplicație Bluetooth" },
      { label: "Montaj", value: "perete / podea / ventilație" },
    ],
    features: ["Capac personalizabil (min. 20 buc.)"],
    images: [{ src: enjoyMoodNegruImg, alt: "Difuzor de parfum Enjoy Mood 3.0, negru, cu emblemă hexagonală aurie" }],
    seo: {
      title: "Enjoy Mood 3.0 Black – Difuzor de parfum | Scentio Milano",
      description: "Enjoy Mood 3.0 Black: difuzor de parfum compact, negru, pentru spații de până la 500 m³, flacon de 950 ml, control prin aplicație. Instalare în Moldova.",
    },
  },
  {
    slug: "enjoy-mood-3-white",
    family: "enjoy-mood-3",
    name: "Enjoy Mood 3.0 White",
    category: "Afaceri",
    subtitle: "Difuzor profesional compact",
    teaser: "Varianta albă a modelului Enjoy Mood 3.0, discretă, pentru spații comerciale mici și medii.",
    description:
      "Varianta albă a modelului Enjoy Mood 3.0: un difuzor discret pentru spații comerciale mici și medii, controlat prin aplicație Bluetooth, cu parfumare constantă pentru spații de până la 500 m³.",
    price: 580,
    coverage: "până la 500 m³",
    capacity: "950 ml (flacon inclus)",
    control: "aplicație Bluetooth",
    coverageM2Max: 166,
    specs: [
      { label: "Acoperire", value: "până la 500 m³ (≈166 m² la 3 m înălțime)" },
      { label: "Capacitate", value: "950 ml (flacon inclus)" },
      { label: "Dimensiuni", value: "220 × 285 × 95 mm" },
      { label: "Greutate", value: "1,7 kg" },
      { label: "Alimentare", value: "100–240 V, 50/60 Hz" },
      { label: "Material", value: "plastic" },
      { label: "Culori", value: "alb / negru" },
      { label: "Control", value: "aplicație Bluetooth" },
      { label: "Montaj", value: "perete / podea / ventilație" },
    ],
    features: ["Capac personalizabil (min. 20 buc.)"],
    images: [{ src: enjoyMoodAlbImg, alt: "Difuzor de parfum Enjoy Mood 3.0, alb, cu emblemă hexagonală aurie" }],
    seo: {
      title: "Enjoy Mood 3.0 White – Difuzor de parfum | Scentio Milano",
      description: "Enjoy Mood 3.0 White: difuzor de parfum compact, alb, pentru spații de până la 500 m³, flacon de 950 ml, control prin aplicație. Instalare în Moldova.",
    },
  },
  {
    slug: "aeris-prime",
    name: "Aeris Prime",
    category: "Afaceri",
    subtitle: "Difuzor HVAC profesional",
    teaser: "Difuzor din metal cu ventilator integrat, pentru sistemul HVAC sau montaj pe perete ori podea.",
    description:
      "Difuzor profesional din metal, cu ventilator integrat și funcționare silențioasă, pentru parfumare uniformă în spații de până la 300 m². Se conectează la sistemul HVAC sau se montează pe perete ori pe podea, iar rezervorul de 500 ml oferă o autonomie extinsă.",
    price: 280,
    coverage: "până la 300 m² / 900 m³",
    capacity: "500 ml",
    control: "Bluetooth (Wi-Fi opțional)",
    coverageM2Max: 300,
    specs: [
      { label: "Acoperire", value: "până la 300 m² / 900 m³" },
      { label: "Capacitate", value: "500 ml" },
      { label: "Consum", value: "0,15–3,02 g/h" },
      { label: "Dimensiuni", value: "356 × 295 × 106 mm" },
      { label: "Greutate", value: "5 kg" },
      { label: "Alimentare", value: "DC 12 V, 7 W" },
      { label: "Material", value: "metal" },
      { label: "Culori", value: "negru / alb" },
      { label: "Control", value: "Bluetooth (Wi-Fi opțional)" },
    ],
    features: ["Ventilator integrat", "Funcționare silențioasă", "Montaj HVAC / perete / podea"],
    images: [{ src: aerisPrimeImg, alt: "Difuzor de parfum Aeris Prime, carcasă neagră din metal, pe o masă din lemn" }],
    seo: {
      title: "Aeris Prime – Difuzor de parfum HVAC | Scentio Milano",
      description: "Aeris Prime: difuzor de parfum din metal pentru HVAC, perete sau podea, spații de până la 300 m², rezervor de 500 ml. Instalare în Moldova.",
    },
  },
  {
    slug: "aeris-one-white",
    family: "aeris-one",
    name: "Aeris One White",
    category: "Afaceri",
    subtitle: "Difuzor profesional de perete",
    teaser: "Compact și elegant, cu detalii din cupru, pentru hoteluri, coridoare, lifturi și buticuri.",
    description:
      "Difuzor compact și elegant pentru hoteluri, coridoare, lifturi și buticuri, cu detalii laterale din cupru. Folosește nebulizare twin-fluid pentru o distribuție uniformă a parfumului, iar aplicația Bluetooth permite reglarea intensității și a programelor.",
    price: 129,
    coverage: "până la 30 m² / 90 m³",
    capacity: "100 ml",
    control: "Bluetooth",
    coverageM2Max: 30,
    specs: [
      { label: "Acoperire", value: "până la 30 m² / 90 m³" },
      { label: "Capacitate", value: "100 ml" },
      { label: "Consum", value: "0,04–0,35 g/h" },
      { label: "Dimensiuni", value: "174 × 156 × 63 mm" },
      { label: "Greutate", value: "590 g" },
      { label: "Alimentare", value: "5 V, 1,5 W (2 baterii tip D sau USB-C)" },
      { label: "Material", value: "plastic" },
      { label: "Culori", value: "alb / negru, detalii cupru" },
      { label: "Control", value: "Bluetooth" },
    ],
    features: ["Blocare de siguranță", "Autonomie lungă pe baterii", "Programare orară", "Montaj pe perete"],
    images: [{ src: aerisOneAlbImg, alt: "Difuzor de parfum de perete Aeris One, alb, cu detalii laterale din cupru" }],
    seo: {
      title: "Aeris One White – Difuzor de parfum de perete | Scentio Milano",
      description: "Aeris One White: difuzor de parfum de perete, alb cu detalii din cupru, pentru spații de până la 30 m², pe baterii sau USB-C. Instalare în Moldova.",
    },
  },
  {
    slug: "aeris-one-black",
    family: "aeris-one",
    name: "Aeris One Black",
    category: "Afaceri",
    subtitle: "Difuzor profesional de perete",
    teaser: "Varianta neagră lucioasă a modelului Aeris One, cu aceleași detalii laterale din cupru.",
    description:
      "Varianta neagră lucioasă a modelului Aeris One, cu aceleași detalii laterale din cupru. Compact și elegant, potrivit pentru hoteluri, coridoare, lifturi și buticuri, cu nebulizare twin-fluid și control prin aplicație Bluetooth.",
    price: 129,
    coverage: "până la 30 m² / 90 m³",
    capacity: "100 ml",
    control: "Bluetooth",
    coverageM2Max: 30,
    specs: [
      { label: "Acoperire", value: "până la 30 m² / 90 m³" },
      { label: "Capacitate", value: "100 ml" },
      { label: "Consum", value: "0,04–0,35 g/h" },
      { label: "Dimensiuni", value: "174 × 156 × 63 mm" },
      { label: "Greutate", value: "590 g" },
      { label: "Alimentare", value: "5 V, 1,5 W (2 baterii tip D sau USB-C)" },
      { label: "Material", value: "plastic" },
      { label: "Culori", value: "negru / alb, detalii cupru" },
      { label: "Control", value: "Bluetooth" },
    ],
    features: ["Blocare de siguranță", "Autonomie lungă pe baterii", "Programare orară", "Montaj pe perete"],
    images: [{ src: aerisOneNegruImg, alt: "Difuzor de parfum de perete Aeris One, negru lucios, cu detalii laterale din cupru" }],
    seo: {
      title: "Aeris One Black – Difuzor de parfum de perete | Scentio Milano",
      description: "Aeris One Black: difuzor de parfum de perete, negru lucios cu detalii din cupru, pentru spații de până la 30 m², pe baterii sau USB-C. Instalare în Moldova.",
    },
  },
  {
    slug: "aeris-oasis-hex",
    name: "Aeris Oasis Hex",
    category: "Afaceri",
    subtitle: "Difuzor inteligent compact",
    teaser: "Ultra-silențios, cu control de la distanță, senzori în timp real și alerte automate.",
    description:
      "Aeris Oasis Hex este un difuzor inteligent, ultra-silențios, pentru parfumare constantă în spații mici și medii. Se controlează de la distanță prin aplicație, include senzori de monitorizare în timp real și trimite alerte automate pentru reumplere, întreruperi de curent și supraîncălzire. Instalare Plug & Play.",
    price: 350,
    coverage: "până la 150 m²",
    capacity: "250 ml",
    control: "aplicație Wi-Fi / Bluetooth",
    coverageM2Max: 150,
    specs: [
      { label: "Acoperire recomandată", value: "până la 150 m²" },
      { label: "Acoperire maximă", value: "130–390 m², în funcție de spațiu" },
      { label: "Capacitate", value: "250 ml" },
      { label: "Autonomie", value: "peste 2 luni" },
      { label: "Nivel zgomot", value: "sub 45 dB" },
      { label: "Control", value: "aplicație Wi-Fi / Bluetooth" },
      { label: "Monitorizare", value: "senzori în timp real + alerte automate" },
    ],
    features: ["Ultra-silențios", "Plug & Play", "Programare și intensitate de oriunde"],
    images: [{ src: aerisOasisHexImg, alt: "Difuzor de parfum Aeris Oasis Hex, hexagonal negru cu auriu, montat pe perete" }],
    seo: {
      title: "Aeris Oasis Hex – Difuzor de parfum inteligent | Scentio Milano",
      description: "Aeris Oasis Hex: difuzor de parfum inteligent, ultra-silențios, cu alerte automate, pentru spații de până la 150 m². Instalare în Moldova.",
    },
  },

  // ——— Produse pentru Casă ———
  {
    slug: "aeris-one-compact",
    name: "Aeris One Compact",
    category: "Casă",
    subtitle: "Difuzor compact de perete",
    teaser: "Pentru living, dormitor, hol sau baie, potrivit și pentru camere de hotel. Pe baterie sau prin USB.",
    description:
      "Difuzor compact pentru living, dormitor, hol sau baie, potrivit și pentru camere de hotel. Nebulizarea twin-fluid distribuie parfumul uniform, iar aplicația Bluetooth permite reglarea intensității și a programelor. Funcționează pe baterie sau prin USB.",
    price: 129,
    coverage: "până la 30 m² / 90 m³",
    capacity: "100 ml",
    control: "Bluetooth",
    coverageM2Max: 30,
    specs: [
      { label: "Acoperire", value: "până la 30 m² / 90 m³" },
      { label: "Capacitate", value: "100 ml" },
      { label: "Consum", value: "0,04–0,35 g/h" },
      { label: "Dimensiuni", value: "148 × 158 × 58 mm" },
      { label: "Greutate", value: "590 g" },
      { label: "Alimentare", value: "5 V, 1,5 W (baterie tip D sau USB)" },
      { label: "Material", value: "PP + acrilic" },
      { label: "Culori", value: "negru / alb" },
      { label: "Control", value: "Bluetooth" },
    ],
    features: ["Blocare de siguranță", "Autonomie lungă pe baterie", "Programare orară", "Montaj pe perete"],
    images: [{ src: aerisOneCompactImg, alt: "Difuzor de parfum Aeris One Compact, negru lucios, pe un blat de piatră" }],
    seo: {
      title: "Aeris One Compact – Difuzor de parfum pentru casă | Scentio Milano",
      description: "Aeris One Compact: difuzor de parfum de perete pentru living, dormitor, hol sau baie, până la 30 m², pe baterie sau USB. Livrare în Moldova.",
    },
  },
  {
    slug: "aeris-mini",
    name: "Aeris Mini",
    category: "Casă",
    subtitle: "Difuzor pentru birou, casă și mașină",
    teaser: "Portabil, cu baterie reîncărcabilă, senzor de mișcare și lumină ambientală în trei culori.",
    description:
      "Aeris Mini parfumează discret spațiile mici: birou, noptieră, baie, hol sau mașină. Are baterie reîncărcabilă prin USB-C, senzor de mișcare, trei niveluri de intensitate și lumină ambientală în trei culori.",
    price: 75,
    coverage: "până la 15 m² / 45 m³",
    capacity: "15 ml",
    control: "3 niveluri de intensitate",
    coverageM2Max: 15,
    specs: [
      { label: "Acoperire", value: "până la 15 m² / 45 m³" },
      { label: "Capacitate", value: "15 ml" },
      { label: "Consum", value: "0,03–0,15 g/h" },
      { label: "Dimensiuni", value: "Ø69 × 129 mm" },
      { label: "Greutate", value: "318 g" },
      { label: "Alimentare", value: "5 V USB-C, baterie 2.000 mAh" },
      { label: "Material", value: "aluminiu + PP" },
      { label: "Culori", value: "auriu / argintiu / titan" },
    ],
    features: ["Senzor de mișcare", "3 niveluri de intensitate", "Lumină ambientală în 3 culori", "Portabil"],
    images: [{ src: aerisMiniImg, alt: "Difuzor de parfum portabil Aeris Mini, cilindru închis la culoare cu inel de lumină, pe o masă" }],
    seo: {
      title: "Aeris Mini – Difuzor de parfum portabil | Scentio Milano",
      description: "Aeris Mini: difuzor de parfum portabil pentru birou, casă și mașină, baterie USB-C, senzor de mișcare, până la 15 m². Livrare în Moldova.",
    },
  },

  // ——— Produse pentru Spații Mari ———
  {
    slug: "aeris-ultra",
    name: "Aeris Ultra",
    category: "Spații mari",
    subtitle: "Sistem HVAC de mare capacitate",
    teaser: "Sistem profesional de parfumare pentru HVAC, cu două flacoane de 2,5 L, pentru spații foarte mari.",
    description:
      "Aeris Ultra este un sistem profesional de parfumare pentru integrare în HVAC. Cu două flacoane de 2,5 L și tehnologie twin-fluid, asigură o difuzie puternică și uniformă în spații foarte mari: centre comerciale, hoteluri, săli de evenimente, săli de sport sau clădiri de birouri.",
    price: null,
    coverage: "până la 1.700 m² / 5.100 m³",
    capacity: "2 × 2.500 ml",
    control: "Bluetooth (Wi-Fi opțional)",
    coverageM2Max: 1700,
    specs: [
      { label: "Acoperire", value: "până la 1.700 m² / 5.100 m³" },
      { label: "Capacitate", value: "2 × 2.500 ml" },
      { label: "Consum", value: "0,4–8,0 g/h" },
      { label: "Dimensiuni", value: "255 × 153 × 157 mm" },
      { label: "Greutate", value: "4,6 kg" },
      { label: "Alimentare", value: "DC 12 V, 25 W" },
      { label: "Material", value: "aluminiu + acrilic" },
      { label: "Culoare", value: "argintiu" },
      { label: "Control", value: "Bluetooth (Wi-Fi opțional)" },
    ],
    features: ["Conectare HVAC", "Flacoane mari, separate", "Programare orară"],
    images: [{ src: aerisUltraImg, alt: "Sistem de parfumare HVAC Aeris Ultra, cu logo Scentio Milano și două flacoane albe de 2,5 litri" }],
    seo: {
      title: "Aeris Ultra – Sistem de parfumare HVAC | Scentio Milano",
      description: "Aeris Ultra: sistem de parfumare HVAC pentru spații de până la 1.700 m², cu două flacoane de 2,5 L. Instalare în Moldova.",
    },
  },
];

export const getProduct = (slug: string) => products.find((p) => p.slug === slug);

// Prețurile sunt ascunse deocamdată pe site; pentru a le afișa, schimbă în true.
export const SHOW_PRICES = false;

export const formatPrice = (price: number | null) =>
  !SHOW_PRICES ? null : price === null ? "Preț la cerere" : `€ ${price}`;
