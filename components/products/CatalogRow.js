import { useState } from "react";
import Image from "next/image";
import Link from "next/link";

// Rând de catalog (pagina /echipamente): poza în stânga, pe fundal bej, ca în catalogul PDF;
// în dreapta numele, subtitlul, un rezumat scurt, trei specificații cheie, prețul și „Află mai mult”.
export default function CatalogRow({ product, priority = false }) {
  const [active, setActive] = useState(0);
  const image = product.images[active];
  const href = `/echipamente/${product.slug}`;
  const keySpecs = [
    ["Acoperire", product.coverage],
    ["Capacitate", product.capacity],
    ["Control", product.control],
  ].filter(([, value]) => value);

  return (
    <article className="grid items-center gap-8 md:grid-cols-12 md:gap-12 lg:gap-16">
      <div className="relative md:col-span-5">
        <span aria-hidden="true" className="absolute -left-5 bottom-[-1.5rem] top-10 w-2/5 bg-cream-alt sm:-left-8 lg:-left-14" />
        <Link
          href={href}
          tabIndex={-1}
          aria-hidden="true"
          className="group relative block aspect-square overflow-hidden rounded-xl shadow-[0_18px_40px_-24px_rgba(33,29,24,0.45)] hover:opacity-100"
        >
          <Image
            key={image.src.src}
            src={image.src}
            alt={image.alt}
            fill
            priority={priority}
            placeholder="blur"
            sizes="(min-width: 1152px) 460px, (min-width: 768px) 40vw, 100vw"
            className="object-cover transition-transform duration-700 group-hover:scale-[1.03]"
          />
        </Link>
        {product.images.length > 1 && (
          <div className="relative mt-4 flex flex-wrap items-center gap-2" role="group" aria-label={`Culori ${product.name}`}>
            {product.images.map((img, index) => (
              <button
                key={img.src.src}
                type="button"
                onClick={() => setActive(index)}
                aria-pressed={index === active}
                className={`rounded-full border px-3.5 py-1 text-xs tracking-[0.04em] transition-colors ${
                  index === active ? "border-ink bg-ink text-cream" : "border-line-dark/50 text-muted-strong hover:border-ink"
                }`}
              >
                {img.variant}
              </button>
            ))}
          </div>
        )}
      </div>

      <div className="md:col-span-7">
        <h3 className="font-serif text-3xl font-medium leading-tight tracking-[-0.01em] sm:text-4xl">
          <Link href={href}>{product.name}</Link>
        </h3>
        <p className="mt-2 font-serif text-lg italic text-muted-strong">{product.subtitle}</p>
        <p className="mt-4 line-clamp-2 max-w-xl text-[15px] leading-relaxed text-muted-strong">{product.teaser}</p>

        <dl className="mt-6 max-w-xl border-t border-border text-[15px]">
          {keySpecs.map(([label, value]) => (
            <div key={label} className="flex gap-6 border-b border-border py-2.5">
              <dt className="w-28 shrink-0 text-muted">{label}</dt>
              <dd className="font-medium text-ink">{value}</dd>
            </div>
          ))}
        </dl>

        <div className="mt-7 flex flex-wrap items-center gap-x-8 gap-y-5">
          {product.price && <p className="font-serif text-3xl font-medium">{product.price}</p>}
          <Link
            href={href}
            className="inline-block rounded-sm bg-ink px-6 py-[13px] text-sm font-medium tracking-[0.03em] text-cream"
            aria-label={`Aflați mai mult despre ${product.name}`}
          >
            Află mai mult
          </Link>
        </div>
      </div>
    </article>
  );
}
