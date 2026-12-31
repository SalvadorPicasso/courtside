/* =========================================================
   COURTSIDE — Pure UI Rendering Functions
   ========================================================= */
(function () {
  "use strict";

  const CS = (window.CS = window.CS || {});
  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];

  CS.$ = $;
  CS.$$ = $$;

  CS.esc = function (val) {
    return String(val ?? "").replace(/[&<>"']/g, (c) => ({
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      '"': "&quot;",
      "'": "&#39;",
    })[c]);
  };

  CS.rupiah = function (amount) {
    return "Rp " + Number(amount || 0).toLocaleString("id-ID");
  };

  const GENDER_LABELS = {
    all: "Semua Gender",
    MEN: "Pria",
    WOMEN: "Wanita",
    KIDS: "Anak",
    UNISEX: "Unisex",
  };

  /* ---------- Brand, Header, Navigation & Footer ---------- */
  CS.renderBrand = function () {
    const logoMarkup = `${CS.logoMark()}<span class="logo-text"><span class="logo-mark">${CS.esc(STORE.name)}</span><span class="logo-sub">${CS.esc(STORE.tagline)}</span></span>`;
    $$("[data-logo]").forEach((el) => (el.innerHTML = logoMarkup));
    document.title = `${STORE.name} | ${STORE.tagline}`;

    // Announcement ticker (subtle dot separators, zero emojis)
    const items = STORE.announcement.map((t) => `<span>${CS.esc(t)}</span>`).join("");
    $("#announce").innerHTML = `<div class="announce-track">${items}${items}${items}${items}</div>`;

    // Desktop nav
    const navLinks = [
      `<a href="#sale" class="nav-sale">Sale</a>`,
      `<a href="#new" data-reset-filter>Katalog</a>`,
      `<a href="#new" data-cat="sepatu">Sepatu</a>`,
      `<a href="#new" data-cat="bola">Bola</a>`,
      `<a href="#new" data-cat="apparel">Apparel</a>`,
      `<a href="#lookbook">Lookbook</a>`,
    ];
    $("#desktopNav").innerHTML = navLinks.join("");

    // Mobile side nav
    $("#sideNav").innerHTML = `
      <a href="#sale" data-close-nav><span>End of Season Sale</span>${CS.icon("chevronRight", "icon-sm")}</a>
      <a href="#new" data-reset-filter><span>Semua Produk</span>${CS.icon("chevronRight", "icon-sm")}</a>
      <a href="#lookbook" data-close-nav><span>Editorial Lookbook</span>${CS.icon("chevronRight", "icon-sm")}</a>
      <div class="side-label">Kategori</div>
      ${CATEGORIES.map((c) => `<a href="#new" data-cat="${CS.esc(c.id)}"><span>${CS.esc(c.name)}</span>${CS.icon("chevronRight", "icon-sm")}</a>`).join("")}
      <div class="side-label">Bantuan</div>
      ${Object.entries(HELP_PAGES).map(([key, page]) => `<button type="button" class="side-link" data-help="${CS.esc(key)}"><span>${CS.esc(page.title)}</span>${CS.icon("chevronRight", "icon-sm")}</button>`).join("")}
      <div class="side-label">Kontak</div>
      <a href="https://wa.me/${CS.esc(STORE.whatsapp)}" target="_blank" rel="noopener"><span>WhatsApp Admin</span>${CS.icon("arrowRight", "icon-sm")}</a>
    `;

    // Footer
    $("#footerDesc").textContent = STORE.description;
    $("#copyright").textContent = `© ${new Date().getFullYear()} ${STORE.name}. Hak cipta dilindungi.`;

    $("#footerShop").innerHTML = [
      `<li><a href="#sale">End of Season Sale</a></li>`,
      `<li><a href="#new" data-reset-filter>Semua Produk</a></li>`,
      ...CATEGORIES.map((c) => `<li><a href="#new" data-cat="${CS.esc(c.id)}">${CS.esc(c.name)}</a></li>`),
    ].join("");

    $("#footerHelp").innerHTML = Object.entries(HELP_PAGES)
      .map(([key, page]) => `<li><button type="button" class="footer-link" data-help="${CS.esc(key)}">${CS.esc(page.title)}</button></li>`)
      .join("");

    $("#footerContact").innerHTML = `
      <li>${CS.icon("mapPin", "icon-sm")}<span>${CS.esc(STORE.address)}</span></li>
      <li>${CS.icon("mail", "icon-sm")}<a href="mailto:${CS.esc(STORE.email)}">${CS.esc(STORE.email)}</a></li>
      <li>${CS.icon("message", "icon-sm")}<a href="https://wa.me/${CS.esc(STORE.whatsapp)}" target="_blank" rel="noopener">WhatsApp ${CS.esc(STORE.whatsappDisplay)}</a></li>
      <li>${CS.icon("clock", "icon-sm")}<span>${CS.esc(STORE.hours)}</span></li>
    `;

    $("#socials").innerHTML = Object.entries(STORE.socials)
      .map(([name, url]) => `<a href="${CS.esc(url)}" aria-label="${CS.esc(name)}" target="_blank" rel="noopener">${CS.icon(name, "icon-sm")}</a>`)
      .join("");

    $("#waFloat").innerHTML = CS.whatsappIcon();
    $("#waFloat").href = `https://wa.me/${STORE.whatsapp}?text=${encodeURIComponent("Halo " + STORE.name + ", saya ingin bertanya mengenai produk.")}`;
  };

  /* ---------- Hero Slider ---------- */
  CS.renderHero = function () {
    $("#heroTrack").innerHTML = SLIDES.map((s) => `
      <article class="slide">
        <img class="slide-img" src="${CS.esc(s.image)}" alt="${CS.esc(s.title)}" />
        <div class="slide-scrim"></div>
        <div class="slide-content container">
          <span class="slide-eyebrow">${CS.esc(s.eyebrow)}</span>
          <h1 class="slide-title">${CS.esc(s.title).replace(/\n/g, "<br>")}</h1>
          <p class="slide-desc">${CS.esc(s.subtitle)}</p>
          <div class="slide-actions">
            <a href="${CS.esc(s.href)}" class="btn btn-white" ${s.filter ? `data-apply-filter='${CS.esc(JSON.stringify(s.filter))}'` : ""}>
              ${CS.esc(s.cta)} ${CS.icon("arrowRight", "icon-sm")}
            </a>
            ${s.secondaryCta ? `<a href="${CS.esc(s.secondaryHref)}" class="btn btn-outline-light">${CS.esc(s.secondaryCta)}</a>` : ""}
          </div>
        </div>
      </article>
    `).join("");

    $("#heroDots").innerHTML = SLIDES.map((_, i) => `<button type="button" aria-label="Slide ${i + 1}" data-slide="${i}"></button>`).join("");
  };

  /* ---------- Categories ---------- */
  CS.renderCategories = function () {
    $("#catGrid").innerHTML = CATEGORIES.map((c) => {
      const count = PRODUCTS.filter((p) => p.category === c.id).length;
      return `
        <a href="#new" class="cat-card" data-cat="${CS.esc(c.id)}">
          <div class="cat-img"><img src="${CS.esc(c.image)}" alt="${CS.esc(c.name)}" loading="lazy" ${c.imgPos ? `style="object-position:${CS.esc(c.imgPos)}"` : ""} /></div>
          <div class="cat-meta">
            <span class="cat-name">${CS.esc(c.name)}</span>
            <span class="cat-count">${count}</span>
          </div>
        </a>`;
    }).join("");
  };

  /* ---------- Editorial Lookbook Trio ---------- */
  CS.renderPromos = function () {
    $("#promoGrid").innerHTML = PROMOS.map((p) => `
      <a href="${CS.esc(p.href || "#new")}" class="promo-card" ${p.filter ? `data-apply-filter='${CS.esc(JSON.stringify(p.filter))}'` : ""}>
        <img src="${CS.esc(p.image)}" alt="${CS.esc(p.title)}" loading="lazy" />
        <div class="promo-scrim"></div>
        <div class="promo-content">
          <span class="promo-eyebrow">${CS.esc(p.eyebrow)}</span>
          <h3>${CS.esc(p.title)}</h3>
          <p>${CS.esc(p.subtitle)}</p>
          <span class="btn btn-outline-light btn-sm">${CS.esc(p.cta)} ${CS.icon("arrowRight", "icon-sm")}</span>
        </div>
      </a>
    `).join("");
  };

  /* ---------- Product Card ---------- */
  CS.productCard = function (p) {
    const isWished = CS.state.wish.has(p.id);
    const pct = CS.discountPct(p);
    const badges = [];
    if (p.sale && pct > 0) badges.push(`<span class="tag tag-sale">-${pct}%</span>`);
    if (p.isNew) badges.push(`<span class="tag tag-new">Baru</span>`);

    return `
      <article class="product-card" data-open="${p.id}">
        <div class="product-media">
          <div class="product-badges">${badges.join("")}</div>
          <button type="button" class="wish-btn ${isWished ? "on" : ""}" data-wish="${p.id}" aria-label="${isWished ? "Hapus dari wishlist" : "Simpan ke wishlist"}">
            ${CS.icon(isWished ? "heartFill" : "heart")}
          </button>
          <img src="${CS.esc(p.image)}" alt="${CS.esc(p.name)}" loading="lazy" ${p.imgPos ? `style="object-position:${CS.esc(p.imgPos)}"` : ""} />
          <div class="quick-hint">Pilih Ukuran</div>
        </div>
        <div class="product-body">
          <div class="product-meta">
            <span>${CS.esc(CS.catName(p.category))}</span>
            <span>${CS.esc(GENDER_LABELS[p.gender] || p.gender)}</span>
          </div>
          <h3 class="product-name">${CS.esc(p.name)}</h3>
          <div class="product-price-row">
            <span class="product-price ${p.sale ? "is-sale" : ""}">${CS.rupiah(p.price)}</span>
            ${p.oldPrice ? `<span class="product-old-price">${CS.rupiah(p.oldPrice)}</span>` : ""}
          </div>
          ${p.sale ? `<div class="product-promo">${CS.icon("tag", "icon-sm")}<span>Beli 2 Ekstra Diskon 20%</span></div>` : ""}
        </div>
      </article>
    `;
  };

  /* ---------- Flash Sale ---------- */
  CS.renderSale = function () {
    const list = PRODUCTS.filter((p) => p.sale);
    const visible = list.slice(0, CS.state.saleShown);
    $("#saleGrid").innerHTML = visible.map(CS.productCard).join("");

    const moreBtn = $("#loadMoreSale");
    if (moreBtn) {
      const remaining = list.length - visible.length;
      moreBtn.style.display = remaining > 0 ? "" : "none";
      moreBtn.textContent = `Muat ${Math.min(remaining, 4)} Produk Lainnya`;
    }
  };

  /* ---------- Full Catalog ---------- */
  CS.renderCatalog = function () {
    const { category, gender, sort } = CS.state.filters;
    const chips = [{ id: "all", name: "Semua" }, ...CATEGORIES];

    $("#catFilterBar").innerHTML = chips
      .map((c) => `<button type="button" class="chip ${category === c.id ? "active" : ""}" data-cat-chip="${CS.esc(c.id)}">${CS.esc(c.name)}</button>`)
      .join("");

    const gSel = $("#genderSelect");
    const sSel = $("#sortSelect");
    if (gSel) gSel.value = gender;
    if (sSel) sSel.value = sort;

    const list = CS.getFilteredProducts();
    const hasFilter = category !== "all" || gender !== "all" || sort !== "newest";
    $("#catalogCount").innerHTML = `
      <span>Menampilkan <strong>${list.length}</strong> produk</span>
      ${hasFilter ? `<button type="button" class="reset-filter" data-reset-filter>Reset Filter</button>` : ""}
    `;

    $("#catalogGrid").innerHTML = list.length
      ? list.map(CS.productCard).join("")
      : `<div class="grid-empty">
           <p>Tidak ada produk yang cocok dengan filter ini.</p>
           <button type="button" class="btn btn-outline btn-sm" data-reset-filter>Tampilkan Semua Produk</button>
         </div>`;
  };

  /* ---------- Features Strip ---------- */
  CS.renderFeatures = function () {
    $("#featuresGrid").innerHTML = FEATURES.map((f) => `
      <div class="feature-item">
        <div class="feature-icon">${CS.icon(f.icon)}</div>
        <div>
          <strong>${CS.esc(f.title)}</strong>
          <p>${CS.esc(f.desc)}</p>
        </div>
      </div>
    `).join("");
  };

  /* ---------- Badges ---------- */
  CS.syncWishButtons = function (productId) {
    const on = CS.state.wish.has(productId);
    $$(`[data-wish="${productId}"]`).forEach((btn) => {
      btn.classList.toggle("on", on);
      btn.innerHTML = CS.icon(on ? "heartFill" : "heart");
      btn.setAttribute("aria-label", on ? "Hapus dari wishlist" : "Simpan ke wishlist");
    });
  };

  CS.renderWishBadge = function () {
    const count = CS.state.wish.size;
    const badge = $("#wishCount");
    if (badge) {
      badge.textContent = count;
      badge.style.display = count > 0 ? "" : "none";
    }
    const pill = $("#wishDrawerCount");
    if (pill) pill.textContent = count;
  };

  /* ---------- Wishlist Drawer ---------- */
  CS.renderWishlist = function () {
    CS.renderWishBadge();
    const list = [...CS.state.wish].map(CS.findProduct).filter(Boolean);
    const body = $("#wishItems");
    if (!list.length) {
      body.innerHTML = `
        <div class="drawer-empty">
          <div class="drawer-empty-icon">${CS.icon("heart")}</div>
          <p>Belum ada produk tersimpan di wishlist Anda.</p>
          <button type="button" class="btn btn-outline btn-sm" data-close>Jelajahi Katalog</button>
        </div>`;
      return;
    }

    body.innerHTML = list.map((p) => `
      <div class="line-item">
        <div class="line-img"><img src="${CS.esc(p.image)}" alt="${CS.esc(p.name)}" /></div>
        <div class="line-info">
          <div class="line-name" data-open="${p.id}">${CS.esc(p.name)}</div>
          <div class="line-meta">${CS.esc(CS.catName(p.category))} &middot; ${CS.esc(GENDER_LABELS[p.gender] || p.gender)}</div>
          <div class="line-price">${CS.rupiah(p.price)}${p.oldPrice ? `<s>${CS.rupiah(p.oldPrice)}</s>` : ""}</div>
          <div class="line-controls">
            <button type="button" class="btn btn-primary btn-sm" data-open="${p.id}">Pilih Ukuran</button>
            <button type="button" class="line-remove" data-wish="${p.id}">${CS.icon("trash", "icon-sm")}<span>Hapus</span></button>
          </div>
        </div>
      </div>
    `).join("");
  };

  /* ---------- Cart Drawer ---------- */
  CS.renderCart = function () {
    const s = CS.getCartSummary();
    const badge = $("#cartCount");
    badge.textContent = s.count;
    badge.style.display = s.count > 0 ? "" : "none";
    $("#cartDrawerCount").textContent = s.count;

    // Promo progress bar
    const pct = Math.min(100, (s.saleQty / 2) * 100);
    const promoEl = $("#cartPromo");
    promoEl.classList.toggle("unlocked", s.discount > 0);
    promoEl.innerHTML = s.discount > 0
      ? `<div class="promo-progress-head">${CS.icon("check", "icon-sm")}<span>Diskon ekstra 20% aktif! Hemat ${CS.rupiah(s.discount)}</span></div><div class="promo-bar"><span style="width:100%"></span></div>`
      : `<div class="promo-progress-head">${CS.icon("tag", "icon-sm")}<span>${s.saleQty === 0 ? "Beli 2 produk sale untuk diskon ekstra 20%" : `Tambah ${s.saleNeeded} produk sale lagi untuk ekstra 20%`}</span></div><div class="promo-bar"><span style="width:${pct}%"></span></div>`;

    const body = $("#cartItems");
    if (!s.items.length) {
      body.innerHTML = `
        <div class="drawer-empty">
          <div class="drawer-empty-icon">${CS.icon("bag")}</div>
          <p>Keranjang belanja Anda masih kosong.</p>
          <button type="button" class="btn btn-outline btn-sm" data-close>Mulai Belanja</button>
        </div>`;
    } else {
      body.innerHTML = s.items.map((item, idx) => `
        <div class="line-item">
          <div class="line-img"><img src="${CS.esc(item.product.image)}" alt="${CS.esc(item.product.name)}" /></div>
          <div class="line-info">
            <div class="line-name" data-open="${item.product.id}">${CS.esc(item.product.name)}</div>
            <div class="line-meta">Ukuran: ${CS.esc(item.size)} &middot; #${CS.esc(item.product.sku)}</div>
            <div class="line-price">${CS.rupiah(item.product.price)}${item.product.oldPrice ? `<s>${CS.rupiah(item.product.oldPrice)}</s>` : ""}</div>
            <div class="line-controls">
              <div class="qty-box">
                <button type="button" data-qty="${idx}" data-delta="-1" aria-label="Kurangi">${CS.icon("minus", "icon-sm")}</button>
                <span>${item.qty}</span>
                <button type="button" data-qty="${idx}" data-delta="1" aria-label="Tambah">${CS.icon("plus", "icon-sm")}</button>
              </div>
              <button type="button" class="line-remove" data-remove="${idx}">${CS.icon("trash", "icon-sm")}<span>Hapus</span></button>
            </div>
          </div>
        </div>
      `).join("");
    }

    $("#cartSummaryRows").innerHTML = `
      <div class="cart-row"><span>Subtotal</span><span class="tabular">${CS.rupiah(s.subtotal)}</span></div>
      ${s.discount > 0 ? `<div class="cart-row discount"><span>Diskon Beli 2 Sale (20%)</span><span class="tabular">-${CS.rupiah(s.discount)}</span></div>` : ""}
      <div class="cart-row total"><span>Total</span><span class="tabular">${CS.rupiah(s.grandTotal)}</span></div>
    `;
    $("#openCheckoutBtn").disabled = s.items.length === 0;
  };

  /* ---------- Product Detail Modal ---------- */
  CS.renderProductModal = function (productId) {
    const p = CS.findProduct(productId);
    if (!p) return null;
    const sizes = SIZES[p.type] || SIZES.default;
    const pct = CS.discountPct(p);
    const isWished = CS.state.wish.has(p.id);

    $("#productModalBody").innerHTML = `
      <div class="pm-grid">
        <div class="pm-media">
          <div class="product-badges">
            ${p.sale && pct > 0 ? `<span class="tag tag-sale">-${pct}%</span>` : ""}
            ${p.isNew ? `<span class="tag tag-new">Baru</span>` : ""}
          </div>
          <img src="${CS.esc(p.image)}" alt="${CS.esc(p.name)}" />
        </div>
        <div class="pm-info">
          <span class="pm-eyebrow">${CS.esc(CS.catName(p.category))} &middot; ${CS.esc(GENDER_LABELS[p.gender] || p.gender)} &middot; #${CS.esc(p.sku)}</span>
          <h2>${CS.esc(p.name)}</h2>
          <div class="pm-price-row">
            <span class="pm-price ${p.sale ? "is-sale" : ""}">${CS.rupiah(p.price)}</span>
            ${p.oldPrice ? `<s>${CS.rupiah(p.oldPrice)}</s>` : ""}
          </div>
          ${p.sale ? `<div class="pm-promo-box">${CS.icon("tag", "icon-sm")}<span>Beli 2 produk sale, diskon ekstra 20%</span></div>` : ""}
          <p class="pm-desc">${CS.esc(p.description || "Produk original berkualitas tinggi untuk performa maksimal di lapangan maupun gaya harian.")}</p>
          <div class="pm-size-head">
            <span>Pilih Ukuran</span>
            ${p.type === "shoe" ? `<button type="button" class="size-guide-link" data-help="panduan-ukuran">${CS.icon("ruler", "icon-sm")}<span>Panduan Ukuran</span></button>` : ""}
          </div>
          <div class="size-grid" id="pmSizeGrid">
            ${sizes.map((sz, i) => `<button type="button" class="size-btn ${sizes.length === 1 && i === 0 ? "active" : ""}" data-size="${CS.esc(sz)}">${CS.esc(sz)}</button>`).join("")}
          </div>
          <div class="pm-actions">
            <button type="button" class="btn btn-primary" id="pmAddBtn">Tambah ke Keranjang</button>
            <button type="button" class="pm-wish-btn ${isWished ? "on" : ""}" data-wish="${p.id}" aria-label="Wishlist">${CS.icon(isWished ? "heartFill" : "heart")}</button>
          </div>
          <ul class="pm-points">
            <li>${CS.icon("shield", "icon-sm")}<span>100% produk original bergaransi</span></li>
            <li>${CS.icon("truck", "icon-sm")}<span>Gratis ongkir seluruh Indonesia</span></li>
            <li>${CS.icon("refresh", "icon-sm")}<span>Gratis tukar ukuran dalam 7 hari</span></li>
          </ul>
        </div>
      </div>
    `;
    return { product: p, defaultSize: sizes.length === 1 ? sizes[0] : null };
  };

  /* ---------- Checkout Modal ---------- */
  CS.renderCheckoutSummary = function () {
    const s = CS.getCartSummary();
    $("#coSummary").innerHTML = `
      <div class="co-summary-title">Ringkasan Pesanan (${s.count} item)</div>
      <div class="co-items">
        ${s.items.map((item) => `
          <div class="co-item">
            <span>${CS.esc(item.product.name)} (${CS.esc(item.size)} &times; ${item.qty})</span>
            <strong class="tabular">${CS.rupiah(item.lineTotal)}</strong>
          </div>`).join("")}
      </div>
      ${s.discount > 0 ? `<div class="co-discount-line"><span>Diskon Beli 2 Sale (20%)</span><span class="tabular">-${CS.rupiah(s.discount)}</span></div>` : ""}
      <div class="co-total-line"><span>Total Pembayaran</span><span class="tabular">${CS.rupiah(s.grandTotal)}</span></div>
    `;
  };

  /* ---------- Help Modal ---------- */
  CS.renderHelpModal = function (key) {
    const page = HELP_PAGES[key];
    if (!page) return false;
    $("#helpModalTitle").textContent = page.title;
    $("#helpModalSubtitle").textContent = page.subtitle;
    $("#helpModalBody").innerHTML = page.html;
    return true;
  };

  /* ---------- Search Results ---------- */
  CS.renderSearch = function (query) {
    const q = query.trim().toLowerCase();
    const wrap = $("#searchResults");
    const list = q
      ? PRODUCTS.filter((p) => `${p.name} ${p.sku} ${CS.catName(p.category)} ${p.gender} ${GENDER_LABELS[p.gender] || ""}`.toLowerCase().includes(q))
      : PRODUCTS.filter((p) => p.isNew).slice(0, 6);

    if (!list.length) {
      wrap.innerHTML = `<p class="muted text-center" style="padding:36px 0;">Tidak ditemukan produk untuk "${CS.esc(q)}".</p>`;
      return;
    }

    wrap.innerHTML = `
      <div class="search-label">${q ? `Hasil pencarian (${list.length})` : "Rekomendasi Terbaru"}</div>
      <div class="search-grid">
        ${list.map((p) => `
          <button type="button" class="sr-item" data-open="${p.id}">
            <div class="sr-img"><img src="${CS.esc(p.image)}" alt="${CS.esc(p.name)}" /></div>
            <div>
              <div class="sr-name">${CS.esc(p.name)}</div>
              <div class="sr-meta">${CS.esc(CS.catName(p.category))} &middot; ${CS.rupiah(p.price)}</div>
            </div>
          </button>`).join("")}
      </div>
    `;
  };
})();
