# Scentio Milano — scentiomilano.com

Site-ul Scentio Milano, distribuitor oficial Scent Company Milano în Republica Moldova:
marketing olfactiv și sisteme de difuzare a parfumului pentru hoteluri, clinici,
săli de fitness, showroom-uri auto, retail și birouri.

## Dezvoltare

```bash
npm install --legacy-peer-deps
npm run dev      # http://localhost:3000
npm run build    # build de producție + sitemap (next-sitemap)
```

Stack: Next.js 14 (pages router), Tailwind CSS, găzduit pe Vercel.

## Catalogul de echipamente

Din decembrie 2026, datele produselor se întrețin manual după catalogul oficial
„Catalog de nebulizatoare profesionale”:

- `data/products.ts`: texte, specificații, prețuri (EUR; `null` = „Preț la cerere”) și poze;
- `public/assets/products/`: pozele produselor, decupate din catalog;
- `public/assets/catalog/`: fotografiile de deschidere ale categoriilor;
- `public/catalog-scentio-milano.pdf`: catalogul oficial, comprimat, pentru descărcare.

Când catalogul se schimbă, actualizează aceste fișiere și rulează `npm run build`.
Scripturile vechi din `scripts/catalog/` lucrau după catalogul anterior; **nu le rula**,
pentru că ar suprascrie `data/products.ts` cu datele vechi.
