# Kitchenware Catalog (Static)
Ky është një web faqe statike (single-page) për katalog enësh kuzhine me porositje në WhatsApp.

## Si ta nisni
1. Shkarkoni ZIP-in.
2. Nxirrni skedarët (extract).
3. Dyfish-klikoni `index.html` (hapet në shfletues). Nuk ju duhet server.

## Ndrysho numrin e WhatsApp-it
- Hap `assets/js/app.js` dhe gjej `CONFIG.whatsappNumber`. Vendos numrin tuaj në formatin ndërkombëtar, p.sh. `+35567XXXXXXX`.

## Shto/ndrysho produktet
- Te `assets/js/app.js`, kërko `const PRODUCTS = [...]`.
- Kopjo një objekt ekzistues dhe ndrysho fushat: `id`, `title`, `brand`, `category`, `price`, `oldPrice` (opsionale), `inStock`, `sku`, `image` (opsionale), `description`.
- Mund të përdorësh `assets/img/placeholder.png` nëse s’ke foto.

## Funksione
- Kërkim, filtrime sipas kategorisë dhe brandit, çmim min/max, renditje.
- Shto në listë porosie (cart) dhe dërgo një mesazh unik në WhatsApp me të gjitha produktet.
- Ruajtje e listës në `localStorage` që të mos humbasë kur rifreskohet faqja.
