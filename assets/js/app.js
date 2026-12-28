/*
 * Miraya storefront behaviour.
 * Shared header, footer and dialogs; bag, wishlist and search (stored in localStorage);
 * renderers for the home, collection, product and help pages.
 */
(() => {
  "use strict";

  const M = window.MIRAYA;
  const IMG = window.MIRAYA_IMAGES || {};
  if (!M) return;

  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));
  const page = document.body.dataset.page || "";
  const params = new URLSearchParams(location.search);
  const reduceMotion = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const behavior = () => (reduceMotion ? "auto" : "smooth");

  const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const inr = (n) => "₹" + Math.round(n).toLocaleString("en-IN");
  const pctOff = (p) => Math.round((1 - p.price / p.mrp) * 100);
  const plural = (n, word) => `${n} ${word}${n === 1 ? "" : "s"}`;

  M.products.forEach((p, i) => { p.idx = i; p.sku = "MRY" + (24101 + i); });
  const bySlug = new Map(M.products.map((p) => [p.slug, p]));
  const photos = (p) => IMG[p.img] || [];
  const pUrl = (p) => `product.html?p=${encodeURIComponent(p.slug)}`;
  const posOf = (stem) => {
    for (const list of Object.values(IMG)) {
      const hit = list.find((x) => x.src === stem);
      if (hit) return hit.pos;
    }
    return "50% 20%";
  };

  /* ---------- Storage ---------- */
  const store = {
    get(key, fallback) {
      try { const v = JSON.parse(localStorage.getItem("miraya:" + key)); return v ?? fallback; } catch { return fallback; }
    },
    set(key, value) {
      try { localStorage.setItem("miraya:" + key, JSON.stringify(value)); } catch { /* storage unavailable */ }
    }
  };
  let cart = [];
  let wish = new Set();
  let coupon = null;
  const loadState = () => {
    cart = store.get("cart", []).filter((l) => bySlug.has(l.slug) && M.sizes.includes(l.size));
    wish = new Set(store.get("wish", []).filter((s) => bySlug.has(s)));
    coupon = store.get("coupon", null);
  };
  loadState();

  /* ---------- Icons ---------- */
  const ICONS = {
    search: '<circle cx="11" cy="11" r="6.5"/><path d="m20 20-4.2-4.2"/>',
    heart: '<path d="M12 20s-7.5-4.6-7.5-10.2A4.3 4.3 0 0 1 12 7.3a4.3 4.3 0 0 1 7.5 2.5C19.5 15.4 12 20 12 20z"/>',
    bag: '<path d="M5.5 8h13l-1 12.5h-11L5.5 8z"/><path d="M9 10V6.5a3 3 0 0 1 6 0V10"/>',
    menu: '<path d="M4 7h16M4 12h16M4 17h11"/>',
    close: '<path d="M6 6l12 12M18 6 6 18"/>',
    chevDown: '<path d="m6 9 6 6 6-6"/>',
    chevRight: '<path d="m9 5 7 7-7 7"/>',
    chevLeft: '<path d="m15 5-7 7 7 7"/>',
    arrowRight: '<path d="M4 12h15M13 6l6 6-6 6"/>',
    plus: '<path d="M12 5v14M5 12h14"/>',
    minus: '<path d="M5 12h14"/>',
    tag: '<path d="M3.5 12.5V4.5a1 1 0 0 1 1-1h8l8 8a1.4 1.4 0 0 1 0 2l-7 7a1.4 1.4 0 0 1-2 0l-8-8z"/><circle cx="8" cy="8" r="1.4"/>',
    truck: '<path d="M2.5 6.5h11v9h-11zM13.5 9.5h4l3 3.2v2.8h-7"/><circle cx="6.5" cy="17.5" r="1.8"/><circle cx="17" cy="17.5" r="1.8"/>',
    cash: '<rect x="2.5" y="6" width="19" height="12" rx="1.5"/><circle cx="12" cy="12" r="2.6"/><path d="M6 9.5v.01M18 14.5v.01"/>',
    returns: '<path d="M4 9.5h11a4.8 4.8 0 0 1 0 9.6H8.5"/><path d="M8 5.5 4 9.5l4 4"/>',
    check: '<path d="m5 12.5 4.5 4.5L19 7.5"/>',
    ruler: '<path d="m3.5 15.5 12-12 5 5-12 12z"/><path d="m7.5 11.5 2 2M10.5 8.5l2 2M13.5 5.5l2 2"/>',
    expand: '<path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5"/>',
    pin: '<path d="M12 21s-6.5-5.8-6.5-11a6.5 6.5 0 0 1 13 0c0 5.2-6.5 11-6.5 11z"/><circle cx="12" cy="10" r="2.3"/>',
    shield: '<path d="M12 3 4.5 6v5.5c0 4.4 3.2 8 7.5 9.5 4.3-1.5 7.5-5.1 7.5-9.5V6L12 3z"/><path d="m9 12 2.2 2.2L15.5 10"/>',
    mail: '<rect x="3" y="5.5" width="18" height="13" rx="1.5"/><path d="m3.5 7 8.5 6 8.5-6"/>',
    phone: '<path d="M6 3.5h3l1.8 4.6-2.3 1.4a11 11 0 0 0 6 6l1.4-2.3 4.6 1.8v3a1.5 1.5 0 0 1-1.6 1.5A17 17 0 0 1 4.5 5.1 1.5 1.5 0 0 1 6 3.5z"/>',
    clock: '<circle cx="12" cy="12" r="8.5"/><path d="M12 7.5V12l3 2"/>',
    sliders: '<path d="M4 7h9M17 7h3M4 17h3M11 17h9"/><circle cx="15" cy="7" r="2"/><circle cx="9" cy="17" r="2"/>',
    sparkle: '<path d="M12 3.5c.6 4.3 2.2 5.9 6.5 6.5-4.3.6-5.9 2.2-6.5 6.5-.6-4.3-2.2-5.9-6.5-6.5 4.3-.6 5.9-2.2 6.5-6.5z"/><path d="M18.5 15.5c.2 1.6.9 2.3 2.5 2.5-1.6.2-2.3.9-2.5 2.5-.2-1.6-.9-2.3-2.5-2.5 1.6-.2 2.3-.9 2.5-2.5z"/>',
    instagram: '<rect x="3.5" y="3.5" width="17" height="17" rx="5"/><circle cx="12" cy="12" r="3.8"/><path d="M17.2 6.8v.01"/>',
    facebook: '<path d="M14.5 8.5h2.5v-4h-2.5a4 4 0 0 0-4 4v2.5H8v4h2.5v6h4v-6H17l.5-4h-3v-2a.5.5 0 0 1 .5-.5z"/>',
    pinterest: '<path d="M12 3.5a8.5 8.5 0 0 0-3.1 16.4c-.1-.7-.1-1.8 0-2.6l1-4.3s-.3-.5-.3-1.3c0-1.2.7-2.1 1.6-2.1.7 0 1.1.6 1.1 1.3 0 .8-.5 2-.8 3.1-.2.9.5 1.7 1.4 1.7 1.7 0 2.9-2.2 2.9-4.7 0-1.9-1.3-3.4-3.7-3.4-2.7 0-4.4 2-4.4 4.3 0 .8.2 1.3.6 1.8"/>',
    youtube: '<rect x="2.5" y="5.5" width="19" height="13" rx="3.5"/><path d="m10.2 9.3 4.6 2.7-4.6 2.7z"/>'
  };
  const icon = (name) => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">${ICONS[name] || ""}</svg>`;

  /* ---------- Images ---------- */
  const DIR = "assets/img/products/";
  function img(stem, { alt = "", sizes = "100vw", pos, cls = "", eager = false } = {}) {
    const load = eager ? `fetchpriority="high"` : `loading="lazy"`;
    return `<img src="${DIR}${stem}-640.webp" srcset="${DIR}${stem}-640.webp 640w, ${DIR}${stem}-1280.webp 1280w" sizes="${sizes}" alt="${esc(alt)}" width="640" height="853" ${load} decoding="async"${cls ? ` class="${cls}"` : ""} style="object-position:${pos || posOf(stem)}">`;
  }

  /* ---------- Shared fragments ---------- */
  const NAV = [
    { label: "New In", href: "collection.html?tag=new", key: "tag:new", thumb: "midnight-velvet-suit-set-1" },
    ...Object.entries(M.categories).map(([k, c]) => ({ label: c.name, href: `collection.html?cat=${k}`, key: "cat:" + k, thumb: c.cover, pos: c.coverPos })),
    { label: "Bestsellers", href: "collection.html?tag=bestseller", key: "tag:bestseller", thumb: "scarlet-suit-set-2" }
  ];
  const navKey = page === "collection"
    ? (params.get("cat") ? "cat:" + params.get("cat") : params.get("tag") ? "tag:" + params.get("tag") : "")
    : "";

  function priceHtml(p) {
    return `<span class="price"><span class="price__now">${inr(p.price)}</span><s class="price__mrp"><span class="sr-only">MRP </span>${inr(p.mrp)}</s><span class="price__off">${pctOff(p)}% off</span></span>`;
  }

  const CARD_SIZES = "(min-width: 1024px) 24vw, (min-width: 640px) 32vw, 48vw";
  const RAIL_SIZES = "(min-width: 1024px) 24vw, (min-width: 640px) 38vw, 66vw";

  function card(p, { sizes = CARD_SIZES, eager = false, h = 3 } = {}) {
    const [a, b] = photos(p);
    if (!a) return "";
    const badge = p.tags.includes("new")
      ? `<span class="badge badge--new">New</span>`
      : p.tags.includes("bestseller") ? `<span class="badge">Bestseller</span>` : "";
    return `<article class="card">
      <a class="card__media" href="${pUrl(p)}" tabindex="-1" aria-hidden="true">${img(a.src, { sizes, pos: a.pos, eager })}${b ? img(b.src, { sizes, pos: b.pos, cls: "card__alt" }) : ""}</a>
      ${badge}
      <button class="wish-btn" type="button" data-wish="${p.slug}" aria-pressed="${wish.has(p.slug)}" aria-label="Save ${esc(p.name)} to wishlist">${icon("heart")}</button>
      <div class="card__body">
        <h${h} class="card__title"><a href="${pUrl(p)}">${esc(p.name)}</a></h${h}>
        ${priceHtml(p)}
      </div>
    </article>`;
  }

  function rail({ id, title, sub = "", href = "", linkText = "View all", items }) {
    if (!items.length) return "";
    return `<section class="section rail" aria-labelledby="${id}">
      <div class="container">
        <div class="section-head section-head--split">
          <div class="section-head__titles"><h2 id="${id}">${esc(title)}</h2>${sub ? `<p>${esc(sub)}</p>` : ""}</div>
          <div class="section-head__actions">
            ${href ? `<a class="link" href="${href}">${linkText} ${icon("arrowRight")}</a>` : ""}
            <div class="rail__nav">
              <button class="rail__btn" type="button" data-rail="-1" aria-label="Scroll ${esc(title)} back">${icon("chevLeft")}</button>
              <button class="rail__btn" type="button" data-rail="1" aria-label="Scroll ${esc(title)} forward">${icon("chevRight")}</button>
            </div>
          </div>
        </div>
        <div class="rail__track">${items.map((p) => card(p, { sizes: RAIL_SIZES })).join("")}</div>
      </div>
    </section>`;
  }

  function initRails(root = document) {
    $$(".rail", root).forEach((r) => {
      const track = $(".rail__track", r);
      const [prev, next] = $$(".rail__btn", r);
      if (!track || !prev) return;
      const sync = () => {
        prev.disabled = track.scrollLeft < 4;
        next.disabled = track.scrollLeft + track.clientWidth >= track.scrollWidth - 4;
      };
      const step = (dir) => track.scrollBy({ left: dir * track.clientWidth * 0.9, behavior: behavior() });
      prev.addEventListener("click", () => step(-1));
      next.addEventListener("click", () => step(1));
      track.addEventListener("scroll", sync, { passive: true });
      addEventListener("resize", sync);
      sync();
    });
  }

  /* ---------- Search ---------- */
  const HAY = new Map(M.products.map((p) => [p.slug, [
    p.name, p.name.replace(/-/g, ""), p.color, M.colorGroups[p.colorGroup]?.name, p.fabric,
    M.categories[p.cat]?.name, p.occasion.join(" "), p.tags.join(" "), p.desc
  ].join(" ").toLowerCase()]));

  function matches(p, q) {
    const hay = HAY.get(p.slug);
    return q.toLowerCase().split(/\s+/).filter(Boolean).every((t) =>
      hay.includes(t) || (t.length > 3 && t.endsWith("s") && hay.includes(t.slice(0, -1))));
  }

  const POPULAR = ["Anarkali", "Co-ord set", "Cotton", "Pink", "Velvet", "Festive", "Workwear"];
  const hit = (p) => {
    const ph = photos(p)[0];
    return `<a class="search-hit" href="${pUrl(p)}">${img(ph.src, { sizes: "64px", pos: ph.pos })}<span><span class="search-hit__name">${esc(p.name)}</span>${priceHtml(p)}</span></a>`;
  };

  function renderSearch(raw) {
    const body = $("[data-search-body]");
    if (!body) return;
    const q = raw.trim();
    if (!q) {
      const trending = M.products.filter((p) => p.tags.includes("bestseller")).slice(0, 4);
      body.innerHTML = `
        <div><p class="search__label">Popular searches</p><div class="chips">${POPULAR.map((s) => `<a class="chip" href="collection.html?q=${encodeURIComponent(s)}">${icon("search")}${s}</a>`).join("")}</div></div>
        <div><p class="search__label">Trending now</p><div class="search__results">${trending.map(hit).join("")}</div></div>`;
      return;
    }
    const res = M.products.filter((p) => matches(p, q));
    body.innerHTML = res.length
      ? `<div><p class="search__label">${plural(res.length, "style")} found</p><div class="search__results">${res.slice(0, 6).map(hit).join("")}</div>
          <p class="search__all"><a class="link" href="collection.html?q=${encodeURIComponent(q)}">See all ${plural(res.length, "result")} ${icon("arrowRight")}</a></p></div>`
      : `<div><p class="search__empty">No styles match “${esc(q)}”. Try a colour, fabric or silhouette, like “pink”, “cotton” or “anarkali”.</p></div>`;
  }

  /* ---------- Chrome: announcement, header, footer, dialogs ---------- */
  function renderAnnounce() {
    const el = $("[data-announce]");
    if (!el) return;
    const items = [
      `Free express shipping on orders above <strong>₹999</strong>`,
      `Flat ₹300 off above ₹2,999 with code <strong>FESTIVE300</strong>`,
      `Easy 7-day returns and exchanges`
    ];
    el.innerHTML = `<div class="container announce__track">${items.map((t, i) => `<p class="announce__item${i === 0 ? " is-active" : ""}"><span>${t}</span></p>`).join("")}</div>`;
    const ps = $$(".announce__item", el);
    let i = 0;
    setInterval(() => {
      if (document.hidden || el.matches(":hover")) return;
      ps[i].classList.remove("is-active");
      i = (i + 1) % ps.length;
      ps[i].classList.add("is-active");
    }, 4500);
  }

  function renderHeader() {
    const el = $("[data-header]");
    if (!el) return;
    el.innerHTML = `
      <div class="container header__bar">
        <button class="icon-btn header__menu" type="button" data-open="mnav" aria-label="Open menu" aria-haspopup="dialog">${icon("menu")}</button>
        <a class="header__logo" href="index.html"><img src="assets/img/brand/logo-horizontal.png" alt="Miraya home" width="421" height="96"></a>
        <nav class="header__nav" aria-label="Main">
          <ul>${NAV.map((n) => `<li><a href="${n.href}"${n.key === navKey ? ' aria-current="page"' : ""}>${n.label}</a></li>`).join("")}</ul>
        </nav>
        <div class="header__actions">
          <button class="icon-btn" type="button" data-open="search" aria-label="Search" aria-haspopup="dialog">${icon("search")}</button>
          <a class="icon-btn header__wish" href="collection.html?view=wishlist" aria-label="Wishlist">${icon("heart")}<span class="count" data-wish-count hidden></span></a>
          <button class="icon-btn" type="button" data-open="cart" aria-label="Shopping bag" aria-haspopup="dialog">${icon("bag")}<span class="count" data-cart-count hidden></span></button>
        </div>
      </div>`;
    const onScroll = () => el.classList.toggle("is-scrolled", scrollY > 40);
    addEventListener("scroll", onScroll, { passive: true });
    onScroll();
  }

  function renderFooter() {
    const el = $("[data-footer]");
    if (!el) return;
    const socials = [["instagram", "Instagram", "https://www.instagram.com/mirayaluxe2026/"], ["facebook", "Facebook", "https://www.facebook.com/"], ["pinterest", "Pinterest", "https://www.pinterest.com/"], ["youtube", "YouTube", "https://www.youtube.com/"]];
    el.innerHTML = `
      <div class="container footer__top">
        <div class="footer__brand">
          <img src="assets/img/brand/logo-full-light.png" alt="Miraya" width="480" height="526" loading="lazy">
          <p>Suit sets, kurta sets, anarkalis and co-ords in colours made for celebrating, and fabrics made for every day.</p>
          <div class="socials">${socials.map(([i, label, href]) => `<a href="${href}" target="_blank" rel="noopener" aria-label="Miraya on ${label}">${icon(i)}</a>`).join("")}</div>
        </div>
        <nav aria-labelledby="footer-shop">
          <h2 class="footer__title" id="footer-shop">Shop</h2>
          <ul class="footer__links">${NAV.map((n) => `<li><a href="${n.href}">${n.label}</a></li>`).join("")}</ul>
        </nav>
        <nav aria-labelledby="footer-help">
          <h2 class="footer__title" id="footer-help">Help</h2>
          <ul class="footer__links">
            <li><a href="help.html#shipping">Shipping &amp; delivery</a></li>
            <li><a href="help.html#returns">Returns &amp; exchanges</a></li>
            <li><a href="help.html#size-guide">Size guide</a></li>
            <li><a href="help.html#faq">FAQs</a></li>
            <li><a href="collection.html?view=wishlist">Your wishlist</a></li>
          </ul>
        </nav>
        <div>
          <h2 class="footer__title">Talk to us</h2>
          <div class="footer__contact">
            <a href="mailto:care@miraya.in">care@miraya.in</a>
            <a href="tel:+919811745497">+91 98117 45497</a>
            <span>Monday to Saturday, 10am to 7pm</span>
            <a href="help.html#contact">All contact options</a>
          </div>
        </div>
      </div>
      <div class="container footer__bottom">
        <p>© ${new Date().getFullYear()} Miraya. All rights reserved.</p>
        <div class="footer__pay" aria-label="Payment options">${["UPI", "Visa", "Mastercard", "RuPay", "Net banking", "Cash on delivery"].map((x) => `<span>${x}</span>`).join("")}</div>
      </div>`;
  }

  function sizeTables(unit) {
    const conv = (v) => (unit === "cm" ? Math.round(v * 2.54) : v);
    const table = (caption, data) => {
      const keys = Object.keys(data);
      return `<table class="size-table">
        <caption>${caption}</caption>
        <thead><tr><th scope="col">Size</th>${keys.map((k) => `<th scope="col">${k}</th>`).join("")}</tr></thead>
        <tbody>${M.sizes.map((s, i) => `<tr><th scope="row">${s}</th>${keys.map((k) => `<td>${conv(data[k][i])}</td>`).join("")}</tr>`).join("")}</tbody>
      </table>`;
    };
    const u = unit === "cm" ? "cm" : "inches";
    return table(`Kurta and tops, in ${u}`, M.sizeChart.top) + table(`Bottoms, in ${u}`, M.sizeChart.bottom);
  }

  const sizeChartBlock = () => `
    <div data-sc-root>
      <div class="unit-toggle" role="group" aria-label="Measurement unit">
        <button type="button" data-unit="in" aria-pressed="true">Inches</button>
        <button type="button" data-unit="cm" aria-pressed="false">Centimetres</button>
      </div>
      <div data-sc-tables>${sizeTables("in")}</div>
    </div>`;

  function renderDialogs() {
    const navRows = NAV.map((n) => `<li><a class="mnav__link" href="${n.href}">${img(n.thumb, { sizes: "52px", pos: n.pos })}<span>${n.label}</span>${icon("chevRight")}</a></li>`).join("");
    document.body.insertAdjacentHTML("beforeend", `
      <dialog class="drawer drawer--left" id="mnav" aria-label="Menu">
        <div class="drawer__panel">
          <div class="drawer__head">
            <img src="assets/img/brand/logo-horizontal.png" alt="Miraya" width="421" height="96">
            <button class="icon-btn" type="button" data-close aria-label="Close menu">${icon("close")}</button>
          </div>
          <nav class="drawer__body" aria-label="Mobile">
            <ul class="mnav__list">${navRows}</ul>
            <div class="mnav__extra">
              <a href="collection.html?view=wishlist">Wishlist</a>
              <a href="help.html#shipping">Shipping &amp; delivery</a>
              <a href="help.html#returns">Returns &amp; exchanges</a>
              <a href="help.html#size-guide">Size guide</a>
              <a href="help.html#contact">Contact us</a>
            </div>
          </nav>
        </div>
      </dialog>

      <dialog class="sheet" id="search" aria-label="Search">
        <div class="container">
          <form class="search__form" role="search" action="collection.html">
            ${icon("search")}
            <label class="sr-only" for="search-input">Search Miraya</label>
            <input id="search-input" name="q" type="search" placeholder="Search anarkalis, cotton sets, pink…" autocomplete="off" enterkeyhint="search" autofocus>
            <button class="icon-btn" type="button" data-close aria-label="Close search">${icon("close")}</button>
          </form>
          <div class="search__body" data-search-body aria-live="polite"></div>
        </div>
      </dialog>

      <dialog class="drawer drawer--right" id="cart" aria-labelledby="cart-title">
        <div class="drawer__panel">
          <div class="drawer__head">
            <h2 id="cart-title">Your bag <span data-cart-heading></span></h2>
            <button class="icon-btn" type="button" data-close aria-label="Close bag">${icon("close")}</button>
          </div>
          <div class="drawer__body" data-cart-body></div>
          <div class="drawer__foot" data-cart-foot hidden></div>
        </div>
      </dialog>

      ${page === "product" ? `
      <dialog class="modal" id="sizechart" aria-labelledby="sizechart-title">
        <div class="modal__panel">
          <div class="drawer__head">
            <h2 id="sizechart-title">Size chart</h2>
            <button class="icon-btn" type="button" data-close aria-label="Close size chart">${icon("close")}</button>
          </div>
          <div class="modal__body">
            ${sizeChartBlock()}
            <p class="modal__note">These are body measurements. If you are between two sizes, choose the larger one for an easier fit.</p>
          </div>
        </div>
      </dialog>
      <dialog class="lightbox" id="lightbox" aria-label="Image viewer">
        <div class="lightbox__stage" data-lb-stage></div>
        <button class="icon-btn lightbox__close" type="button" data-close aria-label="Close image viewer">${icon("close")}</button>
        <button class="icon-btn lightbox__prev" type="button" data-lb="-1" aria-label="Previous image">${icon("chevLeft")}</button>
        <button class="icon-btn lightbox__next" type="button" data-lb="1" aria-label="Next image">${icon("chevRight")}</button>
        <p class="lightbox__count" data-lb-count></p>
      </dialog>` : ""}

      <div class="toast-region" role="status" aria-live="polite" data-toasts></div>`);

    let timer;
    $("#search-input").addEventListener("input", (e) => {
      clearTimeout(timer);
      timer = setTimeout(() => renderSearch(e.target.value), 120);
    });
    $("#search-input").addEventListener("keydown", (e) => {
      if (e.key === "Escape") { e.preventDefault(); closeDialog($("#search")); }
    });
    $(".search__form").addEventListener("submit", (e) => {
      if (!$("#search-input").value.trim()) e.preventDefault();
    });
  }

  /* ---------- Dialog helpers ---------- */
  function openDialog(id) {
    const d = document.getElementById(id);
    if (!d || d.open) return;
    d.classList.remove("is-closing");
    if (id === "cart") renderCart();
    if (id === "search") renderSearch($("#search-input").value);
    d.showModal();
  }

  function closeDialog(d) {
    if (!d || !d.open || d.classList.contains("is-closing")) return;
    if (reduceMotion) { d.close(); return; }
    d.classList.add("is-closing");
    const done = () => {
      d.removeEventListener("animationend", onEnd);
      if (!d.classList.contains("is-closing")) return;
      d.classList.remove("is-closing");
      d.close();
    };
    const onEnd = (e) => { if (e.target === d) done(); };
    d.addEventListener("animationend", onEnd);
    setTimeout(done, 450);
  }

  document.addEventListener("cancel", (e) => {
    if (e.target instanceof HTMLDialogElement) { e.preventDefault(); closeDialog(e.target); }
  }, true);

  /* ---------- Toasts and counters ---------- */
  function toast(msg, ic = "check") {
    const region = $("[data-toasts]");
    if (!region) return;
    const el = document.createElement("div");
    el.className = "toast";
    el.innerHTML = `${icon(ic)}<span>${esc(msg)}</span>`;
    region.append(el);
    while (region.children.length > 2) region.firstElementChild.remove();
    setTimeout(() => { el.classList.add("is-leaving"); setTimeout(() => el.remove(), 320); }, 2800);
  }

  const cartCount = () => cart.reduce((n, l) => n + l.qty, 0);

  function updateCounts() {
    const n = cartCount();
    $$("[data-cart-count]").forEach((el) => { el.textContent = n; el.hidden = !n; });
    $$('[data-open="cart"]').forEach((b) => b.setAttribute("aria-label", n ? `Shopping bag, ${plural(n, "item")}` : "Shopping bag"));
    const w = wish.size;
    $$("[data-wish-count]").forEach((el) => { el.textContent = w; el.hidden = !w; });
    $$(".header__wish").forEach((a) => a.setAttribute("aria-label", w ? `Wishlist, ${w} saved` : "Wishlist"));
  }

  const replay = (el, cls) => { el.classList.remove(cls); void el.offsetWidth; el.classList.add(cls); };

  /* ---------- Wishlist ---------- */
  let onWishChange = () => {};
  function toggleWish(slug, btn) {
    const p = bySlug.get(slug);
    if (!p) return;
    const on = !wish.has(slug);
    if (on) wish.add(slug); else wish.delete(slug);
    store.set("wish", [...wish]);
    $$(`[data-wish="${slug}"]`).forEach((b) => b.setAttribute("aria-pressed", String(on)));
    if (btn) replay(btn, "pop");
    if (on) $$("[data-wish-count]").forEach((el) => replay(el, "bump"));
    updateCounts();
    toast(on ? "Saved to your wishlist" : "Removed from your wishlist", "heart");
    onWishChange();
  }

  /* ---------- Bag ---------- */
  function saveCart() {
    store.set("cart", cart);
    updateCounts();
    if ($("#cart")?.open) renderCart();
  }

  function addToCart(slug, size) {
    const line = cart.find((l) => l.slug === slug && l.size === size);
    if (line) line.qty = Math.min(5, line.qty + 1);
    else cart.unshift({ slug, size, qty: 1 });
    saveCart();
    $$("[data-cart-count]").forEach((el) => replay(el, "bump"));
  }

  const OFFER_CODES = M.offers.map((o) => o.code);
  function couponValue(code, sub) {
    if (code === "MIRAYA10") return { amount: Math.min(300, Math.round(sub * 0.1)) };
    if (code === "FESTIVE300") return sub >= 2999 ? { amount: 300 } : { amount: 0, hint: `Add ${inr(2999 - sub)} more to use FESTIVE300.` };
    if (code === "PREPAID5") return { amount: Math.round(sub * 0.05) };
    return { amount: 0 };
  }

  function totals() {
    let mrp = 0;
    let sub = 0;
    cart.forEach((l) => { const p = bySlug.get(l.slug); mrp += p.mrp * l.qty; sub += p.price * l.qty; });
    const c = coupon ? couponValue(coupon, sub) : { amount: 0 };
    const ship = sub === 0 || sub >= 999 ? 0 : 99;
    return { mrp, sub, disc: mrp - sub, coupon: c, ship, total: Math.max(0, sub - c.amount) + ship };
  }

  function renderCart(message) {
    const body = $("[data-cart-body]");
    const foot = $("[data-cart-foot]");
    if (!body) return;
    const n = cartCount();
    $("[data-cart-heading]").textContent = n ? `(${n})` : "";

    if (!cart.length) {
      const picks = M.products.filter((p) => p.tags.includes("bestseller")).slice(0, 3);
      body.innerHTML = `
        <div class="cart-empty">
          <span class="empty__icon">${icon("bag")}</span>
          <h3>Your bag is empty</h3>
          <p>Add a style you love and it will wait for you here.</p>
          <a class="btn btn--primary" href="collection.html?tag=new">Shop new arrivals</a>
        </div>
        <div class="cart-suggest">
          <h4>Customer favourites</h4>
          <div class="mini-list">${picks.map((p) => { const ph = photos(p)[0]; return `<a class="mini" href="${pUrl(p)}">${img(ph.src, { sizes: "56px", pos: ph.pos })}<span>${esc(p.name)}<br><strong>${inr(p.price)}</strong></span></a>`; }).join("")}</div>
        </div>`;
      foot.hidden = true;
      foot.innerHTML = "";
      return;
    }

    const t = totals();
    const lines = cart.map((l, i) => {
      const p = bySlug.get(l.slug);
      const ph = photos(p)[0];
      return `<li class="line">
        <a class="line__img" href="${pUrl(p)}" tabindex="-1" aria-hidden="true">${img(ph.src, { sizes: "88px", pos: ph.pos })}</a>
        <div class="line__info">
          <a class="line__name" href="${pUrl(p)}">${esc(p.name)}</a>
          <p class="line__meta">Size ${l.size} · ${esc(p.color)}</p>
          <div class="line__row">
            <div class="qty" role="group" aria-label="Quantity">
              <button type="button" data-qty="${i}" data-step="-1" aria-label="Decrease quantity"${l.qty <= 1 ? " disabled" : ""}>${icon("minus")}</button>
              <output>${l.qty}</output>
              <button type="button" data-qty="${i}" data-step="1" aria-label="Increase quantity"${l.qty >= 5 ? " disabled" : ""}>${icon("plus")}</button>
            </div>
            <p class="line__price"><strong>${inr(p.price * l.qty)}</strong><s><span class="sr-only">MRP </span>${inr(p.mrp * l.qty)}</s></p>
          </div>
          <button class="line__remove" type="button" data-remove="${i}">Remove</button>
        </div>
      </li>`;
    }).join("");

    const couponBlock = coupon
      ? `<div class="coupon-applied"><span><strong>${esc(coupon)}</strong> applied${t.coupon.amount ? `, you save ${inr(t.coupon.amount)}` : ""}</span><button type="button" data-coupon-remove>Remove</button></div>
         ${t.coupon.hint ? `<p class="coupon-msg is-error">${t.coupon.hint}</p>` : ""}`
      : `<form class="coupon" data-coupon-form novalidate>
           <label class="sr-only" for="coupon-input">Coupon code</label>
           <input id="coupon-input" name="code" placeholder="Coupon code, e.g. MIRAYA10" autocomplete="off" autocapitalize="characters">
           <button class="btn btn--outline" type="submit">Apply</button>
         </form>`;

    body.innerHTML = `
      <ul class="cart-lines">${lines}</ul>
      <div class="cart-extras">
        ${couponBlock}
        <p class="coupon-msg${message?.type ? " is-" + message.type : ""}" data-coupon-msg aria-live="polite">${message ? esc(message.text) : ""}</p>
        <dl class="summary">
          <div><dt>Total MRP</dt><dd>${inr(t.mrp)}</dd></div>
          <div><dt>Discount on MRP</dt><dd class="is-save">−${inr(t.disc)}</dd></div>
          ${t.coupon.amount ? `<div><dt>Coupon ${esc(coupon)}</dt><dd class="is-save">−${inr(t.coupon.amount)}</dd></div>` : ""}
          <div><dt>Delivery</dt><dd>${t.ship ? inr(t.ship) : "Free"}</dd></div>
          <div class="summary__total"><dt>Order total</dt><dd>${inr(t.total)}</dd></div>
        </dl>
        <p class="cart__savings">You save ${inr(t.disc + t.coupon.amount)} on this order</p>
      </div>`;

    foot.hidden = false;
    foot.innerHTML = `
      <div class="cart__total"><span>Total <small>incl. of all taxes</small></span><strong>${inr(t.total)}</strong></div>
      <button class="btn btn--primary btn--block cart__checkout" type="button" data-checkout>${icon("shield")} Checkout securely</button>
      <p class="cart__note" data-cart-note>${t.ship ? `Add ${inr(999 - t.sub)} more for free express delivery` : "Free express delivery · Cash on delivery available"}</p>`;
  }

  /* ---------- Global events ---------- */
  document.addEventListener("click", (e) => {
    const t = e.target;
    if (!(t instanceof Element)) return;

    const opener = t.closest("[data-open]");
    if (opener) { e.preventDefault(); openDialog(opener.dataset.open); return; }

    const closer = t.closest("[data-close]");
    if (closer) { closeDialog(closer.closest("dialog")); return; }

    if (t instanceof HTMLDialogElement) { closeDialog(t); return; }

    const wishBtn = t.closest("[data-wish]");
    if (wishBtn) { e.preventDefault(); toggleWish(wishBtn.dataset.wish, wishBtn); return; }

    const qtyBtn = t.closest("[data-qty]");
    if (qtyBtn) {
      const line = cart[Number(qtyBtn.dataset.qty)];
      if (line) { line.qty = Math.max(1, Math.min(5, line.qty + Number(qtyBtn.dataset.step))); saveCart(); }
      return;
    }

    const removeBtn = t.closest("[data-remove]");
    if (removeBtn) {
      const [gone] = cart.splice(Number(removeBtn.dataset.remove), 1);
      store.set("cart", cart);
      updateCounts();
      renderCart(gone ? { type: "ok", text: `Removed ${bySlug.get(gone.slug).name}.` } : null);
      $("#cart .drawer__head .icon-btn")?.focus();
      return;
    }

    if (t.closest("[data-coupon-remove]")) {
      coupon = null;
      store.set("coupon", null);
      renderCart();
      $("#coupon-input")?.focus();
      return;
    }

    if (t.closest("[data-checkout]")) {
      const note = $("[data-cart-note]");
      if (note) {
        note.dataset.state = "demo";
        note.textContent = "Checkout is not connected in this preview. Add your payment gateway to take orders.";
      }
      return;
    }

    const unitBtn = t.closest("[data-unit]");
    if (unitBtn) {
      const root = unitBtn.closest("[data-sc-root]");
      $$("[data-unit]", root).forEach((b) => b.setAttribute("aria-pressed", String(b === unitBtn)));
      $("[data-sc-tables]", root).innerHTML = sizeTables(unitBtn.dataset.unit);
    }
  });

  document.addEventListener("submit", (e) => {
    const form = e.target;
    if (form.matches("[data-coupon-form]")) {
      e.preventDefault();
      const code = form.code.value.trim().toUpperCase();
      if (!code) { renderCart({ type: "error", text: "Enter a coupon code first." }); $("#coupon-input")?.focus(); return; }
      if (!OFFER_CODES.includes(code)) {
        renderCart({ type: "error", text: `${code} isn't a valid code. Try MIRAYA10.` });
        const input = $("#coupon-input");
        if (input) { input.value = code; input.focus(); }
        return;
      }
      const check = couponValue(code, totals().sub);
      if (check.hint) { renderCart({ type: "error", text: check.hint }); $("#coupon-input")?.focus(); return; }
      coupon = code;
      store.set("coupon", code);
      renderCart({ type: "ok", text: `${code} applied. You save ${inr(check.amount)}.` });
      return;
    }
    if (form.matches("[data-subscribe]")) {
      e.preventDefault();
      const input = form.querySelector("input");
      const msg = form.parentElement.querySelector(".subscribe__msg");
      const ok = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(input.value.trim());
      input.setAttribute("aria-invalid", String(!ok));
      msg.textContent = ok
        ? "You're on the list. Use MIRAYA10 for 10% off your first order."
        : "Enter a valid email address, like name@example.com.";
      if (ok) form.reset();
    }
  });

  addEventListener("pageshow", (e) => {
    if (!e.persisted) return;
    loadState();
    updateCounts();
    $$("[data-wish]").forEach((b) => b.setAttribute("aria-pressed", String(wish.has(b.dataset.wish))));
  });

  /* ---------- Home ---------- */
  function initHome() {
    const cats = $("[data-home-cats]");
    if (cats) {
      cats.innerHTML = Object.entries(M.categories).map(([k, c]) => {
        const n = M.products.filter((p) => p.cat === k).length;
        return `<a class="cat-tile" href="collection.html?cat=${k}">
          <div class="cat-tile__media">${img(c.cover, { sizes: "(min-width: 768px) 24vw, 48vw", pos: c.coverPos })}</div>
          <div class="cat-tile__label"><h3 class="cat-tile__name">${c.name}</h3><span class="cat-tile__cta">${plural(n, "style")}</span></div>
        </a>`;
      }).join("");
    }

    const newRail = $("[data-home-new]");
    if (newRail) {
      newRail.outerHTML = rail({
        id: "new-arrivals", title: "New arrivals", sub: "Fresh from the Miraya studio.",
        href: "collection.html?tag=new", items: M.products.filter((p) => p.tags.includes("new"))
      });
    }

    const picks = $("[data-home-picks]");
    if (picks) {
      picks.innerHTML = ["rani-pink-flared-anarkali", "wildberry-magenta-anarkali", "blossom-pink-floral-co-ord-set"].map((s) => {
        const p = bySlug.get(s);
        const ph = photos(p)[0];
        return `<a class="pick" href="${pUrl(p)}"><span class="pick__img">${img(ph.src, { sizes: "(min-width: 900px) 12vw, 30vw", pos: ph.pos })}</span><span class="pick__name">${esc(p.name)}</span><strong>${inr(p.price)}</strong></a>`;
      }).join("");
    }

    const best = $("[data-home-best]");
    if (best) best.innerHTML = M.products.filter((p) => p.tags.includes("bestseller")).slice(0, 8).map((p) => card(p)).join("");

    const occ = $("[data-home-occasions]");
    if (occ) {
      const covers = { Festive: "marigold-suit-set-1", Everyday: "ivory-kurta-pyjama-set-1", Workwear: "sandstone-kurta-palazzo-1", "Wedding guest": "rose-garden-anarkali-1", Party: "noir-gold-suit-set-1" };
      occ.innerHTML = M.occasions.map((o) => `<li><a class="occasion" href="collection.html?occasion=${encodeURIComponent(o)}">
          <span class="occasion__img">${img(covers[o], { sizes: "(min-width: 768px) 18vw, 38vw" })}</span>
          <span class="occasion__name">${o}</span>
        </a></li>`).join("");
    }
    initRails();
  }

  /* ---------- Collection ---------- */
  const OCC_TITLES = { Festive: "Festive wear", Everyday: "Everyday wear", Workwear: "Workwear", "Wedding guest": "Wedding guest edit", Party: "Partywear" };
  const OCC_BLURBS = {
    Festive: "Colour, shine and swish for pujas, mehendis and every celebration in between.",
    Everyday: "Breathable sets that keep the workweek and the weekend easy.",
    Workwear: "Polished, comfortable sets that take you from the morning meeting to dinner.",
    "Wedding guest": "Rich fabrics and statement silhouettes for the shaadi season.",
    Party: "Evening-ready sets with a little drama."
  };
  const PRICES = [
    { id: "u2000", label: "Under ₹2,000", test: (v) => v < 2000 },
    { id: "2000-2999", label: "₹2,000 to ₹2,999", test: (v) => v >= 2000 && v < 3000 },
    { id: "3000-3999", label: "₹3,000 to ₹3,999", test: (v) => v >= 3000 && v < 4000 },
    { id: "4000+", label: "₹4,000 and above", test: (v) => v >= 4000 }
  ];
  const SORTS = [["featured", "Recommended"], ["new", "New arrivals"], ["price-asc", "Price: low to high"], ["price-desc", "Price: high to low"], ["discount", "Biggest discount"]];
  const SORTERS = {
    featured: (a, b) => a.idx - b.idx,
    new: (a, b) => b.tags.includes("new") - a.tags.includes("new") || a.idx - b.idx,
    "price-asc": (a, b) => a.price - b.price || a.idx - b.idx,
    "price-desc": (a, b) => b.price - a.price || a.idx - b.idx,
    discount: (a, b) => pctOff(b) - pctOff(a) || a.idx - b.idx
  };

  function initCollection() {
    const main = $("#main");
    const q = (params.get("q") || "").trim();
    const catKey = M.categories[params.get("cat")] ? params.get("cat") : "";
    const tag = ["new", "bestseller"].includes(params.get("tag")) ? params.get("tag") : "";
    const occ = M.occasions.includes(params.get("occasion")) ? params.get("occasion") : "";
    const color = M.colorGroups[params.get("color")] ? params.get("color") : "";
    const isWish = params.get("view") === "wishlist";

    let title = "All styles";
    let blurb = "Suit sets, kurta sets, anarkalis and co-ords, all in one place.";
    if (isWish) { title = "Your wishlist"; blurb = "Styles you have saved on this device. Pick a size and add them to your bag when you are ready."; }
    else if (q) { title = `Results for “${q}”`; blurb = "Matching styles from every collection."; }
    else if (catKey) { title = M.categories[catKey].name; blurb = M.categories[catKey].blurb; }
    else if (tag === "new") { title = "New arrivals"; blurb = "The latest styles from the Miraya studio."; }
    else if (tag === "bestseller") { title = "Bestsellers"; blurb = "The styles our customers keep coming back for."; }
    else if (occ) { title = OCC_TITLES[occ] || occ; blurb = OCC_BLURBS[occ] || ""; }
    else if (color) { title = M.colorGroups[color].name; blurb = "Every Miraya style in this colour family."; }
    document.title = `${title} | Miraya`;

    const baseList = () => M.products.filter((p) =>
      (!isWish || wish.has(p.slug)) && (!q || matches(p, q)) && (!catKey || p.cat === catKey) &&
      (!tag || p.tags.includes(tag)) && (!occ || p.occasion.includes(occ)) && (!color || p.colorGroup === color));
    let base = baseList();

    const state = { cat: new Set(), size: new Set(), color: new Set(), price: new Set(), occ: new Set(), sort: SORTS.some(([k]) => k === params.get("sort")) ? params.get("sort") : "featured" };
    const labelFor = {
      cat: (v) => M.categories[v]?.name || v,
      size: (v) => `Size ${v}`,
      color: (v) => M.colorGroups[v]?.name || v,
      price: (v) => PRICES.find((r) => r.id === v)?.label || v,
      occ: (v) => v
    };

    const group = (title, body, open, row = false) =>
      `<details class="filter-group"${open ? " open" : ""}><summary>${title}</summary><div class="filter-group__body${row ? " filter-group__body--row" : ""}">${body}</div></details>`;
    const check = (key, value, label, n, swatch) =>
      `<label class="check"><input type="checkbox" data-f="${key}" value="${esc(value)}">${swatch ? `<span class="swatch-dot" style="--sw:${swatch}"></span>` : ""}<span>${esc(label)}</span><small>${n}</small></label>`;
    const countBy = (fn) => base.filter(fn).length;

    function filtersHtml() {
      const out = [];
      if (!catKey) {
        out.push(group("Category", Object.entries(M.categories).map(([k, c]) => [k, c.name, countBy((p) => p.cat === k)]).filter((x) => x[2]).map(([k, l, n]) => check("cat", k, l, n)).join(""), true));
      }
      out.push(group("Size", M.sizes.map((s) => `<label class="size-opt"><input type="checkbox" data-f="size" value="${s}"><span>${s}</span></label>`).join(""), true, true));
      if (!color) {
        out.push(group("Colour", Object.entries(M.colorGroups).map(([k, c]) => [k, c.name, countBy((p) => p.colorGroup === k), c.hex]).filter((x) => x[2]).map(([k, l, n, hex]) => check("color", k, l, n, hex)).join(""), true));
      }
      out.push(group("Price", PRICES.map((r) => [r.id, r.label, countBy((p) => r.test(p.price))]).filter((x) => x[2]).map(([k, l, n]) => check("price", k, l, n)).join(""), !!catKey));
      if (!occ) {
        out.push(group("Occasion", M.occasions.map((o) => [o, o, countBy((p) => p.occasion.includes(o))]).filter((x) => x[2]).map(([k, l, n]) => check("occ", k, l, n)).join(""), false));
      }
      return out.join("");
    }

    const crumbMid = catKey || tag || occ || color || q || isWish ? `<li><a href="collection.html">Shop</a></li>` : "";
    const showFilters = !isWish && base.length > 1;

    main.innerHTML = `
      <div class="container plp-head">
        <nav class="crumbs" aria-label="Breadcrumb"><ol><li><a href="index.html">Home</a></li>${crumbMid}<li><span aria-current="page">${esc(title)}</span></li></ol></nav>
        <h1>${esc(title)}</h1>
        ${blurb ? `<p>${esc(blurb)}</p>` : ""}
      </div>
      <div class="container plp${showFilters ? "" : " plp--full"}">
        ${showFilters ? `<aside class="plp__aside" aria-label="Filters"><form class="filters" data-filters>${filtersHtml()}</form></aside>` : ""}
        <div class="plp__main">
          <div class="toolbar" data-toolbar>
            <p class="toolbar__count" aria-live="polite" data-count></p>
            <div class="toolbar__right">
              ${showFilters ? `<button class="btn btn--outline filter-toggle" type="button" data-open="filters">${icon("sliders")} Filter &amp; sort</button>` : ""}
              <label class="select"><span class="sr-only">Sort by</span><select data-sort>${SORTS.map(([k, l]) => `<option value="${k}">${l}</option>`).join("")}</select>${icon("chevDown")}</label>
            </div>
          </div>
          <div class="active-filters" data-active></div>
          <div class="product-grid" data-grid></div>
        </div>
      </div>
      ${showFilters ? `
      <dialog class="drawer drawer--left filters-drawer" id="filters" aria-labelledby="filters-title">
        <div class="drawer__panel">
          <div class="drawer__head">
            <h2 id="filters-title">Filter &amp; sort</h2>
            <button class="icon-btn" type="button" data-close aria-label="Close filters">${icon("close")}</button>
          </div>
          <form class="drawer__body filters" data-filters>
            ${group("Sort by", SORTS.map(([k, l]) => `<label class="check"><input type="radio" name="sort-m" data-sort value="${k}"><span>${l}</span></label>`).join(""), true)}
            ${filtersHtml()}
          </form>
          <div class="drawer__foot drawer__foot--split">
            <button class="btn btn--outline" type="button" data-clear>Clear all</button>
            <button class="btn btn--primary" type="button" data-close data-show-count>Show results</button>
          </div>
        </div>
      </dialog>` : ""}`;

    const grid = $("[data-grid]", main);
    const countEl = $("[data-count]", main);
    const active = $("[data-active]", main);
    const toolbar = $("[data-toolbar]", main);

    function sync() {
      $$("[data-f]", main).forEach((i) => { i.checked = state[i.dataset.f].has(i.value); });
      $$("[data-sort]", main).forEach((el) => {
        if (el.type === "radio") el.checked = el.value === state.sort;
        else el.value = state.sort;
      });
    }

    function emptyBase() {
      if (isWish) {
        return `<div class="empty"><span class="empty__icon">${icon("heart")}</span><h2>Your wishlist is empty</h2><p>Tap the heart on any style to save it here for later.</p><a class="btn btn--primary" href="collection.html?tag=new">Explore new arrivals</a></div>`;
      }
      if (q) {
        return `<div class="empty"><span class="empty__icon">${icon("search")}</span><h2>No styles match “${esc(q)}”</h2><p>Check the spelling, or search by colour, fabric or silhouette instead.</p><div class="chips">${POPULAR.map((s) => `<a class="chip" href="collection.html?q=${encodeURIComponent(s)}">${s}</a>`).join("")}</div></div>`;
      }
      return `<div class="empty"><span class="empty__icon">${icon("sparkle")}</span><h2>Nothing here yet</h2><p>New styles are on their way. Meanwhile, browse everything we have.</p><a class="btn btn--primary" href="collection.html">Shop all styles</a></div>`;
    }

    function apply() {
      if (!base.length) {
        toolbar.hidden = true;
        active.innerHTML = "";
        grid.classList.remove("product-grid");
        grid.innerHTML = emptyBase();
        return;
      }
      toolbar.hidden = false;
      grid.classList.add("product-grid");
      const list = base.filter((p) =>
        (!state.cat.size || state.cat.has(p.cat)) &&
        (!state.size.size || [...state.size].some((s) => !p.soldOut.includes(s))) &&
        (!state.color.size || state.color.has(p.colorGroup)) &&
        (!state.price.size || PRICES.some((r) => state.price.has(r.id) && r.test(p.price))) &&
        (!state.occ.size || p.occasion.some((o) => state.occ.has(o)))
      ).sort(SORTERS[state.sort]);

      if (list.length) {
        grid.classList.add("product-grid");
        grid.innerHTML = list.map((p, i) => card(p, { eager: i < 4, h: 2 })).join("");
      } else {
        grid.classList.remove("product-grid");
        grid.innerHTML = `<div class="empty"><span class="empty__icon">${icon("sliders")}</span><h2>No styles match these filters</h2><p>Remove a filter or two to see more of the collection.</p><button class="btn btn--primary" type="button" data-clear>Clear all filters</button></div>`;
      }
      countEl.innerHTML = `<strong>${list.length}</strong> ${list.length === 1 ? "style" : "styles"}`;
      const showBtn = $("[data-show-count]", main);
      if (showBtn) showBtn.textContent = list.length ? `Show ${plural(list.length, "style")}` : "No matching styles";

      const chips = [];
      ["cat", "size", "color", "price", "occ"].forEach((k) => state[k].forEach((v) => {
        chips.push(`<button class="chip" type="button" data-unset="${k}|${esc(v)}" aria-label="Remove filter ${esc(labelFor[k](v))}">${esc(labelFor[k](v))} ${icon("close")}</button>`);
      }));
      active.innerHTML = chips.length ? chips.join("") + `<button class="clear-all" type="button" data-clear>Clear all</button>` : "";
    }

    function clearAll() {
      ["cat", "size", "color", "price", "occ"].forEach((k) => state[k].clear());
      sync();
      apply();
    }

    main.addEventListener("change", (e) => {
      const t = e.target;
      if (t.matches("[data-f]")) {
        const set = state[t.dataset.f];
        if (t.checked) set.add(t.value); else set.delete(t.value);
      } else if (t.matches("[data-sort]")) {
        state.sort = t.value;
      } else return;
      sync();
      apply();
    });

    main.addEventListener("click", (e) => {
      const un = e.target.closest("[data-unset]");
      if (un) {
        const [k, ...rest] = un.dataset.unset.split("|");
        state[k].delete(rest.join("|"));
        sync();
        apply();
        (active.querySelector(".chip") || countEl).focus?.();
        return;
      }
      if (e.target.closest("[data-clear]")) clearAll();
    });

    onWishChange = () => {
      if (!isWish) return;
      base = baseList();
      apply();
    };

    sync();
    apply();
  }

  /* ---------- Product ---------- */
  function initProduct() {
    const main = $("#main");
    const slug = params.get("p");
    const p = slug ? bySlug.get(slug) : M.products[0];
    if (!p) {
      document.title = "Style not found | Miraya";
      main.innerHTML = `<div class="container not-found"><div class="empty"><span class="empty__icon">${icon("search")}</span><h1 class="pdp__title">We couldn't find that style</h1><p>It may have sold out or moved. Browse the latest arrivals instead.</p><a class="btn btn--primary" href="collection.html?tag=new">Shop new arrivals</a></div></div>`;
      return;
    }

    document.title = `${p.name} | Miraya`;
    $('meta[name="description"]')?.setAttribute("content", `${p.name} in ${p.fabric.toLowerCase()}. ${p.desc}`);
    const recent = store.get("recent", []).filter((s) => s !== p.slug && bySlug.has(s));
    store.set("recent", [p.slug, ...recent].slice(0, 10));

    const ph = photos(p);
    const cat = M.categories[p.cat];
    const cg = M.colorGroups[p.colorGroup];
    const n = ph.length;
    const badge = p.tags.includes("new") ? `<span class="badge badge--new">New</span>` : p.tags.includes("bestseller") ? `<span class="badge">Bestseller</span>` : "";
    const soldOut = M.sizes.filter((s) => p.soldOut.includes(s));

    const specs = { ...p.specs, Fabric: p.fabric, Colour: p.color, SKU: p.sku };

    main.innerHTML = `
      <div class="container pdp-wrap">
        <nav class="crumbs" aria-label="Breadcrumb"><ol>
          <li><a href="index.html">Home</a></li>
          <li><a href="collection.html?cat=${p.cat}">${cat.name}</a></li>
          <li><span aria-current="page">${esc(p.name)}</span></li>
        </ol></nav>
        <div class="pdp">
          <section class="gallery" aria-label="Product images">
            <div class="gallery__thumbs">${ph.map((x, i) => `<button class="gallery__thumb" type="button" data-go="${i}" aria-label="Show image ${i + 1} of ${n}" aria-current="${i === 0}">${img(x.src, { sizes: "78px", pos: x.pos })}</button>`).join("")}</div>
            <div class="gallery__main">
              <div class="gallery__track" tabindex="0" aria-label="Image carousel, use arrow keys to browse">
                ${ph.map((x, i) => `<figure class="gallery__slide" data-slide="${i}">${img(x.src, { sizes: "(min-width: 1024px) 46vw, (min-width: 900px) 50vw, 100vw", pos: x.pos, eager: i === 0, alt: `${p.name}, image ${i + 1} of ${n}` })}</figure>`).join("")}
              </div>
              ${badge}
              <button class="gallery__arrow gallery__arrow--prev" type="button" data-step="-1" aria-label="Previous image" disabled>${icon("chevLeft")}</button>
              <button class="gallery__arrow gallery__arrow--next" type="button" data-step="1" aria-label="Next image"${n < 2 ? " disabled" : ""}>${icon("chevRight")}</button>
              <button class="icon-btn gallery__expand" type="button" data-zoom aria-label="View images full screen">${icon("expand")}</button>
              <div class="gallery__dots" aria-hidden="true">${ph.map((_, i) => `<span${i === 0 ? ' class="is-active"' : ""}></span>`).join("")}</div>
            </div>
          </section>

          <div class="pdp__info">
            <div class="pdp__head">
              <h1 class="pdp__title">${esc(p.name)}</h1>
              <p class="pdp__sku">SKU ${p.sku} · ${esc(p.fabric)}</p>
            </div>
            <div>
              <p class="pdp__price price"><span class="price__now">${inr(p.price)}</span><s class="price__mrp">MRP ${inr(p.mrp)}</s><span class="price__off">${pctOff(p)}% off</span></p>
              <p class="tax-note">Inclusive of all taxes</p>
            </div>
            <hr class="pdp__divider">
            <p class="pdp__color"><span class="swatch-dot" style="--sw:${cg.hex}"></span>Colour: <strong>${esc(p.color)}</strong></p>

            <fieldset class="pdp__sizes" data-sizes-block>
              <legend class="pdp__label">Select size</legend>
              <button class="link pdp__chart" type="button" data-open="sizechart">${icon("ruler")} Size chart</button>
              <div class="sizes" data-sizes>
                ${M.sizes.map((s) => {
                  const out = p.soldOut.includes(s);
                  return `<label class="size"><input type="radio" name="size" value="${s}"${out ? " disabled" : ""} aria-describedby="size-error"><span>${s}${out ? '<span class="sr-only">, sold out</span>' : ""}</span></label>`;
                }).join("")}
              </div>
              ${soldOut.length ? `<p class="size-note">Sold out in ${soldOut.join(" and ")}.</p>` : ""}
              <p class="field-error" id="size-error" hidden>Please select a size to continue.</p>
            </fieldset>

            <div class="pdp__actions">
              <button class="btn btn--primary" type="button" data-add>${icon("bag")} Add to bag</button>
              <button class="btn btn--outline" type="button" data-wish="${p.slug}" aria-pressed="${wish.has(p.slug)}" aria-label="Save to wishlist">${icon("heart")} <span class="btn__label">Wishlist</span></button>
            </div>

            <section class="offers" aria-labelledby="offers-title">
              <h2 id="offers-title">${icon("tag")} Offers for you</h2>
              <ul>${M.offers.map((o) => `<li class="offer"><div><p>${esc(o.text)}</p><code>${o.code}</code></div><button type="button" data-copy="${o.code}" aria-label="Copy code ${o.code}">Copy code</button></li>`).join("")}</ul>
            </section>

            <section class="delivery" aria-labelledby="delivery-title">
              <h2 id="delivery-title">${icon("pin")} Check delivery</h2>
              <form class="pincode" data-pincode novalidate>
                <label class="sr-only" for="pincode-input">Delivery pincode</label>
                <input id="pincode-input" name="pin" inputmode="numeric" autocomplete="postal-code" maxlength="6" placeholder="Enter 6-digit pincode" aria-describedby="pincode-result">
                <button type="submit">Check</button>
              </form>
              <div class="pincode-result" id="pincode-result" aria-live="polite"></div>
            </section>

            <ul class="services">
              <li class="service">${icon("truck")}<div><strong>Express delivery</strong><span>Free above ₹999</span></div></li>
              <li class="service">${icon("cash")}<div><strong>Cash on delivery</strong><span>Pay at your door</span></div></li>
              <li class="service">${icon("returns")}<div><strong>Easy returns</strong><span>Within 7 days</span></div></li>
            </ul>

            <div class="acc">
              <details open><summary>Description</summary><div class="acc__body"><p>${esc(p.desc)}</p></div></details>
              <details><summary>Style notes</summary><div class="acc__body"><p>${esc(p.style)}</p></div></details>
              <details><summary>Size &amp; fit</summary><div class="acc__body"><p>${esc(p.fit)}</p><p><button class="link" type="button" data-open="sizechart">${icon("ruler")} View size chart</button></p></div></details>
              <details><summary>Material &amp; care</summary><div class="acc__body"><ul>${p.care.map((c) => `<li>${esc(c)}</li>`).join("")}</ul></div></details>
              <details><summary>Specifications</summary><div class="acc__body"><dl class="spec">${Object.entries(specs).map(([k, v]) => `<div><dt>${esc(k)}</dt><dd>${esc(v)}</dd></div>`).join("")}</dl></div></details>
              <details><summary>Shipping &amp; returns</summary><div class="acc__body"><p>Free express shipping on orders above ₹999, and ₹99 below that. Orders usually leave our studio within 48 hours.</p><p>Return or exchange within 7 days of delivery. Styles must be unworn, with tags attached. <a class="link" href="help.html#returns">Read the full policy</a></p></div></details>
            </div>
          </div>
        </div>
      </div>
      <div data-pdp-rails></div>
      <div class="sticky-atc" data-sticky inert>
        <div class="sticky-atc__price"><span class="price__now">${inr(p.price)}</span><s class="price__mrp">${inr(p.mrp)}</s></div>
        <button class="btn btn--primary" type="button" data-add>${icon("bag")} Add to bag</button>
      </div>`;

    // Recommendations
    const same = M.products.filter((x) => x.cat === p.cat && x.slug !== p.slug);
    const more = M.products.filter((x) => x.cat !== p.cat && (x.colorGroup === p.colorGroup || x.occasion.some((o) => p.occasion.includes(o))));
    const recs = [...same, ...more].slice(0, 8);
    const recentItems = recent.map((s) => bySlug.get(s)).filter(Boolean).slice(0, 8);
    $("[data-pdp-rails]").innerHTML =
      rail({ id: "also-like", title: "You may also like", href: `collection.html?cat=${p.cat}`, linkText: `More ${cat.name.toLowerCase()}`, items: recs }) +
      rail({ id: "recently-viewed", title: "Recently viewed", items: recentItems });
    initRails(main);

    // Structured data
    const ld = document.createElement("script");
    ld.type = "application/ld+json";
    ld.textContent = JSON.stringify({
      "@context": "https://schema.org", "@type": "Product", name: p.name, sku: p.sku, description: p.desc,
      image: ph.map((x) => new URL(`${DIR}${x.src}-1280.webp`, location.href).href),
      brand: { "@type": "Brand", name: "Miraya" }, color: p.color, material: p.fabric,
      offers: { "@type": "Offer", priceCurrency: "INR", price: p.price, availability: "https://schema.org/InStock", url: location.href }
    });
    document.head.append(ld);

    // Gallery
    const track = $(".gallery__track", main);
    const slides = $$(".gallery__slide", main);
    const thumbs = $$(".gallery__thumb", main);
    const dots = $$(".gallery__dots span", main);
    const prev = $(".gallery__arrow--prev", main);
    const next = $(".gallery__arrow--next", main);
    let cur = 0;
    const setCur = (i) => {
      cur = i;
      thumbs.forEach((t, k) => t.setAttribute("aria-current", String(k === i)));
      dots.forEach((d, k) => d.classList.toggle("is-active", k === i));
      prev.disabled = i === 0;
      next.disabled = i === slides.length - 1;
    };
    const go = (i) => {
      const target = Math.max(0, Math.min(slides.length - 1, i));
      track.scrollTo({ left: target * track.clientWidth, behavior: behavior() });
      setCur(target);
    };
    track.addEventListener("scroll", () => {
      const i = Math.round(track.scrollLeft / track.clientWidth);
      if (i !== cur && i >= 0 && i < slides.length) setCur(i);
    }, { passive: true });
    track.addEventListener("keydown", (e) => {
      if (e.key === "ArrowRight") { e.preventDefault(); go(cur + 1); }
      if (e.key === "ArrowLeft") { e.preventDefault(); go(cur - 1); }
      if (e.key === "Enter") openLightbox(cur);
    });
    thumbs.forEach((t) => t.addEventListener("click", () => go(Number(t.dataset.go))));
    prev.addEventListener("click", () => go(cur - 1));
    next.addEventListener("click", () => go(cur + 1));

    const finePointer = matchMedia("(hover: hover) and (pointer: fine)").matches;
    slides.forEach((s, i) => {
      if (finePointer) {
        s.addEventListener("mousemove", (e) => {
          const r = s.getBoundingClientRect();
          s.style.setProperty("--zx", `${((e.clientX - r.left) / r.width) * 100}%`);
          s.style.setProperty("--zy", `${((e.clientY - r.top) / r.height) * 100}%`);
          s.classList.add("is-zoom");
        });
        s.addEventListener("mouseleave", () => s.classList.remove("is-zoom"));
      }
      s.addEventListener("click", () => openLightbox(i));
    });
    $("[data-zoom]", main).addEventListener("click", () => openLightbox(cur));

    // Lightbox
    const lb = $("#lightbox");
    let lbi = 0;
    const showLb = (i) => {
      lbi = (i + n) % n;
      let im = $("[data-lb-img]", lb);
      if (!im) {
        im = document.createElement("img");
        im.dataset.lbImg = "";
        $("[data-lb-stage]", lb).append(im);
      }
      im.src = `${DIR}${ph[lbi].src}-1280.webp`;
      im.alt = `${p.name}, image ${lbi + 1} of ${n}`;
      $("[data-lb-count]", lb).textContent = `${lbi + 1} / ${n}`;
    };
    function openLightbox(i) {
      showLb(i);
      lb.classList.remove("is-closing");
      lb.showModal();
    }
    lb.addEventListener("click", (e) => {
      const step = e.target.closest("[data-lb]");
      if (step) showLb(lbi + Number(step.dataset.lb));
      else if (e.target.matches("[data-lb-stage]")) closeDialog(lb);
    });
    lb.addEventListener("keydown", (e) => {
      if (e.key === "ArrowRight") showLb(lbi + 1);
      if (e.key === "ArrowLeft") showLb(lbi - 1);
    });
    lb.addEventListener("close", () => go(lbi));

    // Size + add to bag
    const sizesBlock = $("[data-sizes-block]", main);
    const sizesEl = $("[data-sizes]", main);
    const err = $("#size-error");
    sizesEl.addEventListener("change", () => { err.hidden = true; });
    const onAdd = () => {
      const chosen = $('input[name="size"]:checked', main);
      if (!chosen) {
        err.hidden = false;
        replay(sizesEl, "shake");
        sizesBlock.scrollIntoView({ behavior: behavior(), block: "center" });
        $('input[name="size"]:not(:disabled)', main)?.focus({ preventScroll: true });
        return;
      }
      addToCart(p.slug, chosen.value);
      openDialog("cart");
    };
    $$("[data-add]", main).forEach((b) => b.addEventListener("click", onAdd));

    // Sticky add-to-bag on small screens
    const sticky = $("[data-sticky]", main);
    const mainAdd = $(".pdp__actions [data-add]", main);
    if ("IntersectionObserver" in window) {
      new IntersectionObserver(([entry]) => {
        const show = !entry.isIntersecting;
        sticky.classList.toggle("is-visible", show);
        sticky.inert = !show;
      }).observe(mainAdd);
    }

    // Copy offer code
    main.addEventListener("click", (e) => {
      const b = e.target.closest("[data-copy]");
      if (!b) return;
      const code = b.dataset.copy;
      const done = (ok) => {
        toast(ok ? `Code ${code} copied` : `Use code ${code} at checkout`, "tag");
        b.textContent = ok ? "Copied" : "Copy code";
        setTimeout(() => { b.textContent = "Copy code"; }, 2000);
      };
      if (navigator.clipboard?.writeText) navigator.clipboard.writeText(code).then(() => done(true), () => done(false));
      else done(false);
    });

    // Pincode check (estimate only, no courier lookup)
    const pinForm = $("[data-pincode]", main);
    const pinInput = $("#pincode-input");
    const pinOut = $("#pincode-result");
    pinInput.addEventListener("input", () => { pinInput.value = pinInput.value.replace(/\D/g, "").slice(0, 6); });
    const checkPin = (v, silent) => {
      if (!/^[1-9]\d{5}$/.test(v)) {
        if (silent) return;
        pinInput.setAttribute("aria-invalid", "true");
        pinOut.innerHTML = `<p class="is-error">Enter a valid 6-digit pincode, like 110001.</p>`;
        return;
      }
      pinInput.removeAttribute("aria-invalid");
      store.set("pin", v);
      const days = 2 + (Number(v[0]) % 4);
      const date = new Date(Date.now() + days * 864e5).toLocaleDateString("en-IN", { weekday: "short", day: "numeric", month: "short" });
      pinOut.innerHTML = `<p>${icon("truck")}<span>Delivery by <strong>${date}</strong> to ${v}</span></p><p>${icon("check")}<span>Cash on delivery available</span></p><p>${icon("check")}<span>Easy 7-day returns and exchanges</span></p>`;
    };
    pinForm.addEventListener("submit", (e) => { e.preventDefault(); checkPin(pinInput.value.trim()); });
    const savedPin = store.get("pin", "");
    if (savedPin) { pinInput.value = savedPin; checkPin(savedPin, true); }
  }

  /* ---------- Help ---------- */
  function initHelp() {
    const sc = $("[data-help-sizes]");
    if (sc) sc.innerHTML = sizeChartBlock();
  }

  /* ---------- Boot ---------- */
  renderAnnounce();
  renderHeader();
  renderFooter();
  renderDialogs();
  if (page === "home") initHome();
  if (page === "collection") initCollection();
  if (page === "product") initProduct();
  if (page === "help") initHelp();
  updateCounts();
})();
