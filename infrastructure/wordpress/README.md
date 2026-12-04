# Christmas collection on dev2

The development site reads a separate Christmas catalog from the isolated WordPress shop. It does not use the checkout, tax, or distance-pricing changes on the `dev` branch.

Set `CHRISTMAS_WORDPRESS_BASE_URL=https://wp-cusi.o7digitalgroup.com/dev` for Vercel **Preview / dev2** and local builds. No credentials are needed to read published seasonal products. The existing `/api/products` catalog keeps using the production WordPress catalog.

`cusi-christmas.php` is installed in `/var/www/html/wp-content/mu-plugins/` inside `o7-wp-cusi-dev`. It adds **Colección de Navidad** to the WordPress admin, with a visual description editor, a featured image, and a sizes/prices table. The initial basket is editable at:

https://wp-cusi.o7digitalgroup.com/dev/wp-admin/post.php?post=76&action=edit

The terracotta pot is editable at:

https://wp-cusi.o7digitalgroup.com/dev/wp-admin/post.php?post=78&action=edit

`seed-christmas.php` creates each supplied product only if its slug is absent, and refuses to run outside the isolated staging database. It expects the optimized user photos at `/tmp/canasto-nochebuenas-premium.webp` and `/tmp/maceta-barro-nochebuena-premium.webp` inside that container. Subsequent product edits belong in WordPress; rerunning the seed preserves those edits.

The website reads `/wp-json/wp/v2/cusi-navidad?_embed&per_page=100&orderby=date&order=asc` server-side, displays all complete published seasonal products in creation order, caches the published content for five minutes, and uses each product’s independently chosen size, dimensions and exact MXN price in the WhatsApp order link. If the catalog is unavailable, the section offers a WhatsApp inquiry without showing a stale or invented price.

Validation: `npm run build`, `npx tsc --noEmit`, the public WordPress response against the supplied sizes/prices, and Firefox checks of the Spanish, English, French and Italian home pages and size selection.

## Additional Christmas wreaths

The December 2026 additions are **Corona de Dos Pinos** (50 cm, 1,500 MXN), **Corona Ocote** (50 cm, 1,200 MXN), and **Corona de Oyamel Sencilla** (40 cm, 500 MXN; 50 cm, 600 MXN). These are additional `cusi_navidad` entries in the same seasonal catalog, with WhatsApp inquiries like the existing Nochebuenas. They do not create or replace WooCommerce products, enable checkout, or change payment, tax or distance-shipping settings. Prices are removed from the photographs; editable catalog prices use the supplied references.

The square, text-free WebP photographs are tracked in `public/navidad/`: `corona-de-dos-pinos.webp`, `corona-ocote.webp`, and `corona-de-oyamel-sencilla.webp`. The original WhatsApp JPEGs remain unchanged. The built-in image generation editor prepared each photo separately with this prompt and its respective source photograph:

> Use case: precise-object-edit. Edit target: the attached original product photograph. Primary request: crop this photograph to the Christmas wreath on the left and remove the entire printed title, dimensions and prices on the right. Output a square catalog product photo with the complete original wreath centered on a pure white background, with a small even margin. Preserve the actual product faithfully: exactly the same foliage, branches, leaves, pinecones, shape, colors and texture as the source. This is a faithful crop and text removal, not a redesign. Do not invent or remove foliage or decorative elements. No text, numbers, prices, logos or watermark anywhere. Keep every edge of the wreath visible.

Wreath sizes require only `code`, `diameter` and `price`. When provided, `height` must be a positive number. Existing Nochebuena heights are retained. The WordPress editor allows an empty height, and the website, WhatsApp link and Studio show only the provided diameter for wreaths.

Deploy `cusi-christmas.php` to the isolated container's existing must-use plugin location. Copy only new product WebP files to `/tmp/` in `o7-wp-cusi-dev`, then run `seed-christmas.php` as `www-data`. The seed skips every existing slug, preserving all prior product edits. Never run this seed against the production WooCommerce database. Deploy the small Studio catalog display update with the existing Railway workflow in `cms/README.md`.

Run `npm test`, `npm run test:studio`, `npx tsc --noEmit`, and `npm run build`. With the website running on port 3001, `node tests/christmas.browser.mjs` verifies all four languages, the three images, both Oyamel selections, the original basket and hero, the 22 regular WooCommerce products and mobile layout in Firefox. Set `CUSI_SITE_URL` for a deployed site and optionally `CUSI_BASELINE_PRODUCTS` to a saved `/api/products` JSON response to compare the original prices and purchase links exactly. This test never submits an order or sends a WhatsApp message.

## Festive homepage slider

The homepage uses a forest-green Christmas background, burgundy delivery ribbon, gold accents and a product-photo carousel. The five published seasonal products appear before the four original bouquet photographs. Missing seasonal slides are derived from WordPress without overwriting the Studio's existing photographs, text or product links. Original Christmas and flower headlines remain editable. Christmas delivery dates and the slogan stay visible when a bouquet is selected. Keyboard navigation, previous/next buttons, thumbnails and pause/play are supported; reduced-motion preference starts playback paused, and hovering pauses automatic advancement.

The decorative backgrounds are `public/navidad/christmas-evergreen-lights.webp` (about 89 KiB) and `public/navidad/christmas-evergreen-lights-mobile.webp` (about 63 KiB), made with the built-in image generation tool. They change no product photograph. Desktop prompt:

> Create a premium Christmas floral boutique website background, wide panoramic landscape composition. Deep forest green velvet-like darkness with real evergreen pine boughs framing only the outer top corners and lower edges, small warm golden fairy lights glowing softly between the pine needles, a very restrained rich burgundy silk ribbon near an outer corner. Editorial luxury florist photography, rich true evergreen colors, candlelit warmth, elegant and joyful rather than rustic. The center 75 percent must remain very dark green, calm, low-contrast, uncluttered negative space so website white text and a separate product photograph can sit above it. No central object or bouquet, no wreath, no people, no room furniture. No typography, letters, logos, numerals, watermark, snow or Santa. This is purely a decorative background to enhance the user's existing CUSI Christmas flower product slider without replacing any products. Landscape 16:9 or wider.

Mobile prompt, using the desktop background as the edit target:

> Use case: precise-object-edit. Recompose this existing Christmas floral boutique decorative backdrop into a tall PORTRAIT mobile website background, approximately 9:16 aspect ratio. Keep the same deep forest green color, real evergreen pine needles, warm tiny gold fairy lights and restrained burgundy silk bow. Place a thin natural border of pine foliage and fairy lights along BOTH SIDE edges as well as the upper corners, so pine and small warm lights remain visible on a narrow phone screen. Keep the central 75 percent almost empty, very dark green and low-contrast for white text and a separate product photo. The pine branches should have natural proportions, never stretched. Preserve the elegant photographic atmosphere of the input. No products, bouquets, wreaths, people, text, logos, snow or watermark. This is an additional mobile background; it does not replace any product image.

`node tests/holiday-slider.browser.mjs` verifies the carousel in Firefox on all four homepages and at 320, 390, 768 and 1440px widths. Set `CUSI_COPY_BASELINE` to a saved `getSiteContent()` JSON response to check original headings, calls to action and slogans exactly. Use `CUSI_SITE_URL` for production checks. `node tests/christmas.browser.mjs` still checks all five product cards and can compare the original WooCommerce catalog with `CUSI_BASELINE_PRODUCTS`. No checkout, shipping, payment, price or CMS configuration is changed by this visual update.

## WordPress media optimization

`cusi-media-optimizer.php` is a must-use plugin for both CUSI WordPress installations. It converts static JPEG/PNG photos and oversized WebP uploads to WebP, fits the full photo within 1600 × 1600 without cropping or enlargement, and generates native WordPress/WooCommerce thumbnails. Quality is 80, with a quality-72 retry for full photos over 300 KiB; this is a target rather than a hard file-size limit. Efficient existing WebP files, animation, GIF and SVG are retained. If recompression would enlarge a small photo, its original stays active.

The normal upload and sideload metadata hook handles future imports automatically. GD is preferred for uploads and conversions to avoid ImageMagick's native-memory peaks in the 512 MiB development container; WordPress retains its other editors as fallbacks for unsupported formats. Attachment IDs, alt text, product references and prices are preserved. Original files and old thumbnails remain at their existing URLs. Each converted attachment stores its original file, metadata and MIME type privately in `_cusi_media_original`; `_cusi_media_optimized` makes repeated runs idempotent. Failures after metadata generation restore the previous attachment state. This reduces the files served, not total disk usage: originals are deliberately retained.

On `o7-vps`, production is container `o7-wp-oliviers54` (`home_url()` must be `https://wp-cusi.o7digitalgroup.com`); development is `o7-wp-cusi-dev` (`https://wp-cusi.o7digitalgroup.com/dev`). Install the plugin as `/var/www/html/wp-content/mu-plugins/cusi-media-optimizer.php`, owned by `www-data`, mode 0644. Copy `optimize-media.php` into `/tmp` in the target container. The CLI worker uses a 256 MiB PHP memory limit for the production WooCommerce extensions without changing the web server's settings. Before bulk changes, back up uploads and attachment records outside the web root. Run commands as `www-data`:

```sh
php /tmp/optimize-media.php                 # read-only inventory
php /tmp/optimize-media.php --apply 67      # one attachment
php /tmp/optimize-media.php --apply         # all image attachments
php /tmp/optimize-media.php --restore 67    # restore explicitly selected IDs
```

Restoration keeps generated WebP files so links already cached by the website keep working. To disable automatic processing, remove only this must-use plugin; do not delete images. `tests/verify-media-optimizer.php` exercises the real WordPress upload pipeline, transparency, generated thumbnails, original preservation and idempotency using temporary fixtures; it refuses to run outside the isolated development database and cleans up its own fixtures.
