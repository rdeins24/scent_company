import Image from "next/image";
import Seo from "../../components/Seo";
import PageHero from "../../components/sections/PageHero";
import DemoBlock from "../../components/sections/DemoBlock";
import Reveal from "../../components/ui/Reveal";
import CatalogRow from "../../components/products/CatalogRow";
import { productsByCategory } from "../../lib/products";
import { SHOW_PRICES } from "../../data/products";
import { breadcrumbSchema } from "../../lib/schema";
import { site } from "../../lib/site";

export default function Echipamente({ groups }) {
  return (
    <div className="dore bg-cream text-ink">
      <Seo
        title="Difuzoare de Parfum Profesionale | Scentio Milano"
        description="Catalogul de difuzoare de parfum Scentio Milano: echipamente pentru afaceri, casă și spații mari. Instalare și întreținere în Moldova."
        path="/echipamente"
        jsonLd={[breadcrumbSchema([{ name: "Acasă", path: "/" }, { name: "Echipamente", path: "/echipamente" }])]}
      />

      <PageHero
        eyebrow="Catalog de nebulizatoare profesionale"
        title="Echipamente de difuzare a parfumului"
        description="De la difuzoare discrete pentru un birou până la sisteme HVAC pentru mii de metri pătrați. Alegem împreună echipamentul potrivit spațiului dumneavoastră, îl instalăm și ne ocupăm de întreținere."
      >
        <div className="mt-10 flex flex-wrap items-center gap-x-8 gap-y-5">
          {/* Catalogul PDF conține prețuri: îl oferim doar când prețurile sunt afișate și pe site */}
          {SHOW_PRICES && (
            <a
              href={site.catalogPdf}
              download
              className="inline-block rounded-sm border border-line-dark px-6 py-[14px] text-sm tracking-[0.03em] text-ink"
            >
              Descarcă catalogul (PDF)
            </a>
          )}
          <nav aria-label="Categorii de echipamente" className="flex flex-wrap gap-x-6 gap-y-2 text-sm">
            {groups.map(({ id, title }) => (
              <a key={id} href={`#${id}`} className="link-arrow">
                {title}
              </a>
            ))}
          </nav>
        </div>
      </PageHero>

      {groups.map(({ category, id, title, subtitle, image, products }, groupIndex) => (
        <section key={category} id={id} aria-labelledby={`${id}-titlu`} className="scroll-mt-20">
          {/* Deschiderea categoriei, ca paginile-separator din catalog */}
          <div className="relative h-56 overflow-hidden sm:h-72 lg:h-[22rem]">
            <Image
              src={image.src}
              alt={image.alt}
              fill
              placeholder="blur"
              priority={groupIndex === 0}
              sizes="100vw"
              className="object-cover"
            />
          </div>
          <div className="bg-cream px-5 pb-6 pt-10 sm:px-8 sm:pt-14 lg:px-14">
            <Reveal className="mx-auto max-w-6xl border-b border-ink pb-8">
              <h2 id={`${id}-titlu`} className="font-serif text-4xl font-medium tracking-[-0.01em] sm:text-5xl">
                {title}
              </h2>
              <p className="mt-3 max-w-2xl text-base leading-relaxed text-muted-strong sm:text-lg">{subtitle}</p>
            </Reveal>
          </div>

          <div className="overflow-hidden bg-cream px-5 pb-20 pt-12 sm:px-8 sm:pb-28 sm:pt-16 lg:px-14">
            <div className="mx-auto max-w-6xl space-y-20 sm:space-y-28">
              {products.map((product, index) => (
                <Reveal key={product.slug}>
                  <CatalogRow product={product} priority={groupIndex === 0 && index === 0} />
                </Reveal>
              ))}
            </div>
          </div>
        </section>
      ))}

      <DemoBlock />
    </div>
  );
}

export async function getStaticProps() {
  return { props: { groups: productsByCategory() } };
}
