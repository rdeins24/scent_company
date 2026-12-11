import { products, productCategories, categoryInfo, formatPrice } from "../data/products";
import { getSegments } from "./content";

// Intervalul de suprafață (m²) tipic fiecărui segment; recomandările se fac după acoperirea maximă a produsului.
const segmentAreas = {
  "aromatizare-hoteluri": [400, 1000],
  "aromatizare-clinici": [30, 200],
  "aromatizare-fitness": [500, 2000],
  "aromatizare-showroom-auto": [800, 2000],
  "aromatizare-retail": [100, 900],
  "aromatizare-restaurante": [30, 500],
};

const fitsArea = (product, [min, max]) =>
  product.category !== "Casă" && product.coverageM2Max >= min && product.coverageM2Max <= max;

// Rândurile tabelului de specificații, în ordinea din catalog
export const specRows = (product) => product.specs;

// Varianta serializabilă (pentru getStaticProps) a unui produs, pentru carduri și listarea din catalog
export const toCard = ({ slug, name, category, subtitle, teaser, price, coverage, capacity, control, images }) => ({
  slug,
  name,
  category,
  subtitle,
  teaser,
  price: formatPrice(price),
  coverage,
  capacity,
  control: control || null,
  image: images[0],
  images,
});

export const categoryId = (category) =>
  category.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/[^a-z0-9]+/g, "-");

export const productsByCategory = () =>
  productCategories.map((category) => ({
    category,
    id: categoryId(category),
    title: categoryInfo[category].title,
    subtitle: categoryInfo[category].subtitle,
    image: categoryInfo[category].image,
    products: products.filter((p) => p.category === category).map(toCard),
  }));

// Recomandări pentru paginile de segment: o singură variantă din fiecare familie (ex. doar Aeris Pro Black)
export const recommendedProducts = (segmentSlug, limit = 3) => {
  const area = segmentAreas[segmentSlug];
  if (!area) return [];
  const seen = new Set();
  return products
    .filter((p) => fitsArea(p, area))
    .sort((a, b) => b.coverageM2Max - a.coverageM2Max)
    .filter((p) => {
      const key = p.family || p.slug;
      if (seen.has(key)) return false;
      seen.add(key);
      return true;
    })
    .slice(0, limit)
    .map(toCard);
};

// Segmentele pentru care produsul are o acoperire potrivită
export const suitableSegments = (product, locale) =>
  getSegments(locale)
    .filter((s) => segmentAreas[s.slug] && fitsArea(product, segmentAreas[s.slug]))
    .map(({ slug, navLabel }) => ({ slug, navLabel }));
