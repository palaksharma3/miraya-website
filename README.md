# Miraya website

A static storefront for Miraya: suit sets, kurta sets, anarkalis and co-ord sets. It's plain HTML, CSS and JavaScript, with no build step and no framework.

## Pages

| File | What it is |
|---|---|
| `index.html` | Home: hero, shop by category, new arrivals, the pink edit, bestsellers, shop by occasion, brand story, newsletter |
| `collection.html` | Product listing with filters (category, size, colour, price, occasion) and sorting. The URL decides what it shows: `?cat=anarkalis`, `?tag=new`, `?tag=bestseller`, `?occasion=Festive`, `?color=pink`, `?q=velvet`, `?view=wishlist` |
| `product.html?p=<slug>` | Product page: gallery with hover zoom and a full-screen viewer, sizes (sold-out sizes crossed out), size chart in inches or cm, offers with copy-code, pincode delivery estimate, accordions, "You may also like", "Recently viewed" |
| `help.html` | Shipping, returns, size guide, FAQs, contact |

The bag (with coupon codes and a Total MRP / Discount / Order total summary), wishlist, search and mobile menu appear on every page. The bag and wishlist are saved in the browser's localStorage.

## Run it

Serve the folder with any static file server, for example:

```
python -m http.server 8000
```

Then open http://localhost:8000. Opening `index.html` straight from disk also mostly works, but a local server is closer to how it will behave once it's live.

## Before going live

All products, prices and shop details are sample content. Replace these:

- **Products**: `assets/js/products.js`. This file has the names, prices, MRPs, fabrics, sold-out sizes, descriptions, care notes and specifications, plus the categories, colour filters, occasions, offer codes and size chart.
- **Product photos**: `assets/img/products/`. Each photo has two sizes, `<name>-640.webp` and `<name>-1280.webp`. `assets/js/images.js` lists the photos for each product and where the face sits in the frame (`pos`). The current photos are free Unsplash images of other labels' clothing. Swap in Miraya's own shoots before launch.
- **Contact details**: `care@miraya.in` and `+91 98765 43210` are placeholders. They appear in `assets/js/app.js` (footer) and `help.html`.
- **Social links**: point to the platforms' home pages. Update them in `renderFooter()` in `assets/js/app.js`.
- **Policies**: free shipping above ₹999, ₹99 delivery below that, 7-day returns and cash on delivery. These are written into `assets/js/app.js`, `index.html` and `help.html`. Change them if your terms differ.
- **Checkout**: the "Checkout securely" button only shows a notice. Connect a payment gateway or platform (Shopify, Razorpay, etc.) to take orders.
- **Pincode check**: shows an estimated delivery date and doesn't call a courier. Connect your logistics partner's serviceability API to make it real.
- **Newsletter**: checks the email format and shows a thank-you message, but doesn't store anything. Connect it to your email tool (Mailchimp, Klaviyo, etc.).

## Brand assets

`assets/img/brand/` holds the logo prepared from `logo_miraya.cdr` (supplied as a PNG):

- `logo-horizontal.png`: header
- `logo-full.png`: gold logo on white
- `logo-full-light.png`: footer, on the dark plum background
- `ornament-divider*.png`: the divider from the logo, used as a decorative rule
- `favicon-64.png` and `apple-touch-icon.png`

For sharper results on high-resolution screens, export the logo from the original CorelDRAW file as SVG and swap it in.

## Design

- **Colours**: rani magenta `#c8117a` (main colour), violet `#6a1b8a`, deep plum `#2a0a31` (footer), blush `#fce7f2`, white, and the logo's gold as an accent. All are CSS variables at the top of `assets/css/styles.css`.
- **Fonts**: Marcellus for headings, which echoes the logo's lettering, and Jost for everything else. Both load from Google Fonts.

## Photo credits

The sample photos come from [Unsplash](https://unsplash.com) and are used under the [Unsplash License](https://unsplash.com/license). Thanks to:

- IMANA (@imanaindia): 26 photos
- Subhra Jyoti Paul (@sjpaul): 6
- nikhil uttam (@nikutm): 5
- Shahenaz India (@shahenazindia): 4
- iKshana Productions (@ikshanaproductions): 2
- Muneeb Malhotra (@muneebmalhotra), GFX Creator (@gfxcreator), Naseebo (@naseebo), Maryam B (@maryambatool), INS Vikrant (@clickoclick_), Drumin (@drumin): 1 each

Unsplash photos are free to use, but the clothing in them belongs to other labels. Replace them with Miraya's own photography before selling these products.
