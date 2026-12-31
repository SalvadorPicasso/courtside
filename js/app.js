/* =========================================================
   COURTSIDE — logika website (tidak perlu diubah untuk
   mengganti isi; edit js/data.js saja)
   ========================================================= */
(function () {
  "use strict";

  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];
  const rupiah = (n) => "Rp " + n.toLocaleString("id-ID");
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const catName = (id) => (CATEGORIES.find((c) => c.id === id) || {}).name || id;

  /* ---------- Ilustrasi produk (SVG) ---------- */
  function art(type, c = {}) {
    const u = c.upper || "#111", a = c.accent || "#fff", s = c.sole || "#eee";
    const svg = {
      shoe: `
        <ellipse cx="102" cy="108" rx="88" ry="6" fill="#000" opacity=".12"/>
        <path d="M12 86 Q10 101 24 101 L182 101 Q196 101 195 88 L194 82 L12 82 Z" fill="${s}"/>
        <path d="M12 88 L195 88" stroke="#000" stroke-opacity=".12" stroke-width="2"/>
        <path d="M14 84 L19 56 Q21 44 33 44 L58 44 Q66 28 84 25 L101 25 Q112 44 133 54 L170 64 Q193 70 194 84 Z" fill="${u}"/>
        <path d="M58 44 Q66 28 84 25 L101 25 Q105 33 110 38 L72 50 Z" fill="#000" opacity=".12"/>
        <path d="M40 78 Q105 72 172 58 Q118 84 46 84 Z" fill="${a}"/>
        <g stroke="${a}" stroke-width="3" stroke-linecap="round" opacity=".9">
          <path d="M84 34 L98 40"/><path d="M90 28 L104 34"/><path d="M79 41 L93 47"/>
        </g>
        <circle cx="31" cy="60" r="4" fill="${a}" opacity=".85"/>`,
      ball: `
        <ellipse cx="100" cy="112" rx="50" ry="5" fill="#000" opacity=".12"/>
        <circle cx="100" cy="60" r="48" fill="${u}"/>
        <g fill="none" stroke="${a}" stroke-width="3">
          <path d="M52 60 H148"/><path d="M100 12 V108"/>
          <path d="M66 26 Q88 60 66 94"/><path d="M134 26 Q112 60 134 94"/>
        </g>
        <circle cx="84" cy="40" r="10" fill="#fff" opacity=".15"/>`,
      jersey: `
        <path d="M70 12 Q100 30 130 12 L160 22 L150 50 L140 46 L140 108 L60 108 L60 46 L50 50 L40 22 Z" fill="${u}"/>
        <path d="M70 12 Q100 30 130 12" fill="none" stroke="${a}" stroke-width="5"/>
        <path d="M60 46 L60 108 M140 46 L140 108" stroke="${a}" stroke-width="4"/>
        <text x="100" y="82" text-anchor="middle" font-family="Poppins,Arial" font-weight="800" font-size="30" fill="${a}">23</text>`,
      bottle: `
        <ellipse cx="100" cy="113" rx="26" ry="4" fill="#000" opacity=".12"/>
        <rect x="88" y="6" width="24" height="14" rx="4" fill="${s}"/>
        <path d="M84 20 H116 Q124 26 124 38 V104 Q124 112 116 112 H84 Q76 112 76 104 V38 Q76 26 84 20 Z" fill="${u}"/>
        <rect x="76" y="52" width="48" height="34" fill="${a}" opacity=".9"/>
        <path d="M86 30 V100" stroke="#fff" stroke-opacity=".25" stroke-width="5" stroke-linecap="round"/>`,
      socks: `
        <path d="M70 10 H100 V70 Q100 76 106 80 L130 94 Q140 102 132 110 Q126 116 116 110 L78 90 Q70 85 70 76 Z" fill="${u}"/>
        <rect x="70" y="10" width="30" height="10" fill="${a}"/><rect x="70" y="24" width="30" height="4" fill="${s}"/>
        <path d="M110 14 H140 V70 Q140 76 146 80 L168 92 Q176 100 170 108 Q164 114 154 108 L118 90 Q110 85 110 76 Z" fill="${u}" opacity=".85"/>
        <rect x="110" y="14" width="30" height="10" fill="${a}"/><rect x="110" y="28" width="30" height="4" fill="${s}"/>`,
      bag: `
        <ellipse cx="100" cy="113" rx="42" ry="4" fill="#000" opacity=".12"/>
        <path d="M84 22 Q84 8 100 8 Q116 8 116 22" fill="none" stroke="${s}" stroke-width="6"/>
        <rect x="62" y="20" width="76" height="92" rx="20" fill="${u}"/>
        <rect x="74" y="62" width="52" height="36" rx="8" fill="${a}" opacity=".9"/>
        <path d="M74 50 H126" stroke="${a}" stroke-width="3"/>`,
      cap: `
        <ellipse cx="100" cy="104" rx="70" ry="6" fill="#000" opacity=".12"/>
        <path d="M44 84 Q44 30 100 30 Q156 30 156 84 Z" fill="${u}"/>
        <path d="M120 84 Q170 80 186 94 Q160 102 118 96 Z" fill="${s}"/>
        <circle cx="100" cy="30" r="5" fill="${a}"/>
        <path d="M100 32 V84" stroke="#000" stroke-opacity=".15" stroke-width="2"/>
        <text x="80" y="70" text-anchor="middle" font-family="Poppins,Arial" font-weight="800" font-size="18" fill="${a}">CS</text>`,
    };
    return `<svg viewBox="0 0 200 120" class="art" aria-hidden="true">${svg[type] || svg.shoe}</svg>`;
  }
  const productImg = (p) =>
    p.image ? `<img src="${esc(p.image)}" alt="${esc(p.name)}" loading="lazy" />` : art(p.type, p.colors);

  /* ---------- Branding ---------- */
  function renderBrand() {
    const logo = `<span class="logo-mark">${esc(STORE.name)}</span><span class="logo-sub">${esc(STORE.tagline)}</span>`;
    $("#logo").innerHTML = logo;
    $$("[data-logo]").forEach((el) => (el.innerHTML = logo));
    document.title = `${STORE.name} | ${STORE.tagline}`;

    const items = STORE.announcement.map((t) => `<span>${esc(t)}</span>`).join("");
    $("#announce").innerHTML = `<div class="announce-track">${items}${items}${items}${items}</div>`;

    $("#footerDesc").textContent = STORE.description;
    $("#copyright").textContent = `© ${new Date().getFullYear()} ${STORE.name}. Semua hak dilindungi.`;
    $("#footerContact").innerHTML = `
      <li>📍 ${esc(STORE.address)}</li>
      <li>✉️ <a href="mailto:${esc(STORE.email)}">${esc(STORE.email)}</a></li>
      <li>💬 <a href="https://wa.me/${STORE.whatsapp}" target="_blank" rel="noopener">WhatsApp</a></li>
      <li>🕙 ${esc(STORE.hours)}</li>`;
    $("#footerShop").innerHTML = CATEGORIES.map((c) => `<li><a href="#new" data-cat="${c.id}">${esc(c.name)}</a></li>`).join("");
    $("#socials").innerHTML = Object.entries(STORE.socials)
      .map(([k, v]) => `<a href="${esc(v)}" aria-label="${k}" target="_blank" rel="noopener">${k[0].toUpperCase()}</a>`).join("");
    $("#waFloat").href = `https://wa.me/${STORE.whatsapp}?text=${encodeURIComponent("Halo " + STORE.name + ", saya mau tanya produk.")}`;

    $("#sideNav").innerHTML = `
      <a href="#sale" data-close-nav>🔥 Sale</a>
      <a href="#new" data-close-nav>✨ New Arrival</a>
      <div class="side-label">Kategori</div>
      ${CATEGORIES.map((c) => `<a href="#new" data-cat="${c.id}">${c.icon} ${esc(c.name)}</a>`).join("")}
      <div class="side-label">Bantuan</div>
      <a href="https://wa.me/${STORE.whatsapp}" target="_blank" rel="noopener">💬 Hubungi Kami</a>`;
  }

  /* ---------- Hero slider ---------- */
  let slideIdx = 0, slideTimer;
  function renderHero() {
    $("#heroTrack").innerHTML = SLIDES.map((s, i) => `
      <div class="slide" style="background:${s.bg}">
        <div class="slide-card">
          <span class="eyebrow">${esc(s.eyebrow)}</span>
          <h1>${esc(s.title).replace(/\n/g, "<br>")}</h1>
          <a href="#sale" class="btn btn-dark btn-sm">${esc(s.cta)} <span class="arrow">›</span></a>
        </div>
        <div class="slide-visual">${s.image ? `<img src="${esc(s.image)}" alt="" />` : art("shoe", s.shoe)}</div>
        <span class="slide-num">0${i + 1}</span>
      </div>`).join("");
    $("#heroDots").innerHTML = SLIDES.map((_, i) => `<button aria-label="Slide ${i + 1}" data-i="${i}"></button>`).join("");
    $("#heroDots").addEventListener("click", (e) => { if (e.target.dataset.i) goSlide(+e.target.dataset.i); });
    $("#heroPrev").onclick = () => goSlide(slideIdx - 1);
    $("#heroNext").onclick = () => goSlide(slideIdx + 1);

    // swipe
    let x0 = null;
    const track = $("#heroTrack");
    track.addEventListener("touchstart", (e) => (x0 = e.touches[0].clientX), { passive: true });
    track.addEventListener("touchend", (e) => {
      if (x0 === null) return;
      const dx = e.changedTouches[0].clientX - x0;
      if (Math.abs(dx) > 40) goSlide(slideIdx + (dx < 0 ? 1 : -1));
      x0 = null;
    });
    goSlide(0);
  }
  function goSlide(i) {
    slideIdx = (i + SLIDES.length) % SLIDES.length;
    $("#heroTrack").style.transform = `translateX(-${slideIdx * 100}%)`;
    $$("#heroDots button").forEach((b, j) => b.classList.toggle("active", j === slideIdx));
    clearInterval(slideTimer);
    slideTimer = setInterval(() => goSlide(slideIdx + 1), 5000);
  }

  /* ---------- Categories & promos ---------- */
  function renderCategories() {
    $("#catRow").innerHTML = CATEGORIES.map((c) => `
      <a href="#new" class="cat-card" data-cat="${c.id}" style="--bg:${c.bg}">
        <span class="cat-icon">${c.icon}</span>
        <span class="cat-name">${esc(c.name)}</span>
      </a>`).join("");
  }
  function renderPromos() {
    $("#promoGrid").innerHTML = PROMOS.map((p) => `
      <div class="promo" style="background:${p.bg}">
        <div class="promo-visual">${p.image ? `<img src="${esc(p.image)}" alt="" />` : art("shoe", p.shoe)}</div>
        <div class="promo-info">
          <a href="#new" class="btn btn-orange btn-sm">Check Now !</a>
          <h3>${esc(p.title)}</h3>
          <p>${esc(p.subtitle)}</p>
        </div>
      </div>`).join("");
  }

  /* ---------- Product cards ---------- */
  function saleCard(p) {
    const pct = Math.round((1 - p.price / p.oldPrice) * 100);
    return `
      <article class="card sale-card" data-id="${p.id}">
        <div class="card-img">${productImg(p)}</div>
        <div class="ribbon">End Of Season Sale</div>
        <div class="card-body">
          <h4 class="card-name">${esc(p.name)}</h4>
          <div class="price">${rupiah(p.price)}</div>
          <div class="old-price">${rupiah(p.oldPrice)}</div>
          <span class="pct">${pct}%</span>
          <div class="promo-line">🏷️ Beli 2 Diskon Ekstra 20%</div>
          <div class="card-meta"><span>#${esc(p.sku)}</span>${heart(p.id)}</div>
          <div class="card-tags"><span>▪ ${esc(catName(p.category))}</span><span class="g">${p.gender}</span></div>
        </div>
      </article>`;
  }
  function newCard(p) {
    return `
      <article class="card new-card" data-id="${p.id}">
        <span class="new-badge">New</span>
        <div class="card-img">${productImg(p)}</div>
        <div class="card-body">
          <h4 class="card-name">${esc(p.name)}</h4>
          <div class="price">${rupiah(p.price)}</div>
          <div class="card-meta"><span>#${esc(p.sku)}</span>${heart(p.id)}</div>
          <div class="card-tags"><span>▪ ${esc(catName(p.category))}</span><span class="g">${p.gender}</span></div>
        </div>
      </article>`;
  }
  const heart = (id) => `<button class="heart ${wish.has(id) ? "on" : ""}" data-wish="${id}" aria-label="Wishlist">♥</button>`;

  let saleShown = 6;
  function renderSale() {
    const list = PRODUCTS.filter((p) => p.sale);
    $("#saleGrid").innerHTML = list.slice(0, saleShown).map(saleCard).join("");
    $("#loadMore").style.display = saleShown >= list.length ? "none" : "";
  }

  let activeCat = "all";
  function renderFilter() {
    const cats = [{ id: "all", name: "Semua" }, ...CATEGORIES];
    $("#filterBar").innerHTML = cats.map((c) => `<button class="chip ${c.id === activeCat ? "active" : ""}" data-filter="${c.id}">${esc(c.name)}</button>`).join("");
  }
  function renderNew() {
    let list = PRODUCTS.filter((p) => p.isNew);
    if (activeCat !== "all") list = PRODUCTS.filter((p) => p.category === activeCat);
    $("#newGrid").innerHTML = list.length ? list.map((p) => (p.sale ? saleCard(p) : newCard(p))).join("")
      : `<p class="empty">Belum ada produk di kategori ini.</p>`;
    renderFilter();
  }
  function setCategory(id) {
    activeCat = id;
    renderNew();
  }

  /* ---------- Features ---------- */
  function renderFeatures() {
    const f = [
      ["✅", "100% Original", "Garansi uang kembali jika tidak asli"],
      ["🚚", "Gratis Ongkir", "Ke seluruh Indonesia tanpa minimum"],
      ["🔄", "Tukar Ukuran", "Gratis tukar ukuran dalam 7 hari"],
      ["💳", "Bisa Cicilan", "Kartu kredit & paylater 0%"],
    ];
    $("#features").innerHTML = f.map(([i, t, d]) => `<div class="feature"><span>${i}</span><div><strong>${t}</strong><p>${d}</p></div></div>`).join("");
  }

  /* ---------- Countdown ---------- */
  function startCountdown() {
    const KEY = "cs_sale_end";
    let end = +localStorage.getItem(KEY);
    if (!end || end < Date.now()) {
      end = Date.now() + STORE.saleEndsInHours * 3600e3;
      localStorage.setItem(KEY, end);
    }
    const pad = (n) => String(n).padStart(2, "0");
    const tick = () => {
      let t = Math.max(0, Math.floor((end - Date.now()) / 1000));
      const d = Math.floor(t / 86400); t %= 86400;
      const h = Math.floor(t / 3600); t %= 3600;
      const m = Math.floor(t / 60), s = t % 60;
      $("#countdown").textContent = `${pad(d)} : ${pad(h)} : ${pad(m)} : ${pad(s)}`;
    };
    tick();
    setInterval(tick, 1000);
  }

  /* ---------- Wishlist ---------- */
  const wish = new Set(JSON.parse(localStorage.getItem("cs_wish") || "[]"));
  function toggleWish(id) {
    wish.has(id) ? wish.delete(id) : wish.add(id);
    localStorage.setItem("cs_wish", JSON.stringify([...wish]));
    $$(`[data-wish="${id}"]`).forEach((b) => b.classList.toggle("on", wish.has(id)));
    toast(wish.has(id) ? "Ditambahkan ke wishlist" : "Dihapus dari wishlist");
  }

  /* ---------- Cart ---------- */
  let cart = JSON.parse(localStorage.getItem("cs_cart") || "[]");
  const saveCart = () => { localStorage.setItem("cs_cart", JSON.stringify(cart)); renderCart(); };
  function addToCart(id, size, qty = 1) {
    const ex = cart.find((i) => i.id === id && i.size === size);
    ex ? (ex.qty += qty) : cart.push({ id, size, qty });
    saveCart();
    toast("Produk ditambahkan ke keranjang");
    const b = $("#cartCount"); b.classList.remove("bump"); void b.offsetWidth; b.classList.add("bump");
  }
  function cartTotals() {
    let count = 0, total = 0;
    cart.forEach((i) => { const p = PRODUCTS.find((x) => x.id === i.id); if (p) { count += i.qty; total += p.price * i.qty; } });
    // Promo: beli 2 item sale -> diskon ekstra 20% untuk item sale
    const saleItems = cart.filter((i) => (PRODUCTS.find((x) => x.id === i.id) || {}).sale);
    const saleQty = saleItems.reduce((a, i) => a + i.qty, 0);
    const discount = saleQty >= 2 ? Math.round(saleItems.reduce((a, i) => a + PRODUCTS.find((x) => x.id === i.id).price * i.qty, 0) * 0.2) : 0;
    return { count, total, discount, grand: total - discount };
  }
  function renderCart() {
    const { count, total, discount, grand } = cartTotals();
    $("#cartCount").textContent = count;
    $("#cartCount").style.display = count ? "" : "none";
    if (!cart.length) {
      $("#cartItems").innerHTML = `<div class="cart-empty"><div>🛒</div><p>Keranjang masih kosong</p><button class="btn btn-outline btn-sm" data-close>Mulai Belanja</button></div>`;
    } else {
      $("#cartItems").innerHTML = cart.map((i, idx) => {
        const p = PRODUCTS.find((x) => x.id === i.id); if (!p) return "";
        return `<div class="cart-item">
          <div class="ci-img">${productImg(p)}</div>
          <div class="ci-info">
            <div class="ci-name">${esc(p.name)}</div>
            <div class="muted small-text">Ukuran: ${esc(i.size)}</div>
            <div class="ci-price">${rupiah(p.price)}</div>
            <div class="qty">
              <button data-qty="${idx}" data-d="-1">−</button><span>${i.qty}</span><button data-qty="${idx}" data-d="1">+</button>
              <button class="ci-remove" data-remove="${idx}">Hapus</button>
            </div>
          </div>
        </div>`;
      }).join("");
    }
    $("#cartTotal").innerHTML = discount
      ? `<s class="muted">${rupiah(total)}</s> ${rupiah(grand)}<small class="disc">Hemat ${rupiah(discount)} (Beli 2 Extra 20%)</small>`
      : rupiah(total);
    $("#checkoutBtn").disabled = !cart.length;
  }
  function checkout() {
    if (!cart.length) return;
    const { total, discount, grand } = cartTotals();
    const lines = cart.map((i, n) => {
      const p = PRODUCTS.find((x) => x.id === i.id);
      return `${n + 1}. ${p.name} (${p.sku})\n   Ukuran: ${i.size} | Qty: ${i.qty} | ${rupiah(p.price * i.qty)}`;
    });
    let msg = `Halo ${STORE.name}, saya mau pesan:\n\n${lines.join("\n")}\n\nSubtotal: ${rupiah(total)}`;
    if (discount) msg += `\nDiskon Beli 2: -${rupiah(discount)}`;
    msg += `\nTotal: ${rupiah(grand)}\n\nNama:\nAlamat:\n`;
    window.open(`https://wa.me/${STORE.whatsapp}?text=${encodeURIComponent(msg)}`, "_blank");
  }

  /* ---------- Product modal ---------- */
  function openProduct(id) {
    const p = PRODUCTS.find((x) => x.id === id); if (!p) return;
    const sizes = SIZES[p.type] || SIZES.default;
    $("#modalBody").innerHTML = `
      <div class="pm-img">${productImg(p)}</div>
      <div class="pm-info">
        <span class="muted small-text">${esc(catName(p.category))} • ${p.gender} • #${esc(p.sku)}</span>
        <h2>${esc(p.name)}</h2>
        <div class="pm-price">${rupiah(p.price)} ${p.oldPrice ? `<s>${rupiah(p.oldPrice)}</s> <span class="pct">${Math.round((1 - p.price / p.oldPrice) * 100)}%</span>` : ""}</div>
        ${p.sale ? `<div class="promo-line">🏷️ Beli 2 produk sale, diskon ekstra 20%</div>` : ""}
        <div class="pm-label">Pilih Ukuran</div>
        <div class="sizes">${sizes.map((s, i) => `<button class="size ${sizes.length === 1 && i === 0 ? "active" : ""}" data-size="${esc(s)}">${esc(s)}</button>`).join("")}</div>
        <div class="pm-actions">
          <button class="btn btn-dark" id="pmAdd">Tambah ke Keranjang</button>
          ${heart(p.id)}
        </div>
        <ul class="pm-points">
          <li>✅ 100% Original, bergaransi</li>
          <li>🚚 Gratis ongkir se-Indonesia</li>
          <li>🔄 Gratis tukar ukuran 7 hari</li>
        </ul>
      </div>`;
    let chosen = sizes.length === 1 ? sizes[0] : null;
    $$(".size", $("#modalBody")).forEach((b) => b.onclick = () => {
      $$(".size", $("#modalBody")).forEach((x) => x.classList.remove("active"));
      b.classList.add("active"); chosen = b.dataset.size;
    });
    $("#pmAdd").onclick = () => {
      if (!chosen) { toast("Pilih ukuran terlebih dahulu"); $(".sizes").classList.add("shake"); setTimeout(() => $(".sizes").classList.remove("shake"), 400); return; }
      addToCart(p.id, chosen); closeAll();
    };
    open("#productModal");
  }

  /* ---------- Search ---------- */
  function doSearch(q) {
    q = q.trim().toLowerCase();
    const box = $("#searchResults");
    if (!q) { box.innerHTML = `<p class="muted center">Ketik untuk mencari produk…</p>`; return; }
    const res = PRODUCTS.filter((p) => (p.name + " " + p.sku + " " + catName(p.category) + " " + p.gender).toLowerCase().includes(q));
    box.innerHTML = res.length
      ? res.map((p) => `<button class="sr-item" data-open="${p.id}"><div class="sr-img">${productImg(p)}</div><div><div class="ci-name">${esc(p.name)}</div><div class="muted small-text">${esc(catName(p.category))} • ${rupiah(p.price)}</div></div></button>`).join("")
      : `<p class="muted center">Produk "${esc(q)}" tidak ditemukan.</p>`;
  }

  /* ---------- Overlays ---------- */
  function open(sel) {
    closeAll(true);
    $(sel).classList.add("open");
    $("#backdrop").classList.add("open");
    document.body.style.overflow = "hidden";
  }
  function closeAll(keepScroll) {
    $$(".drawer.open, .modal.open, .search-overlay.open").forEach((el) => el.classList.remove("open"));
    $("#backdrop").classList.remove("open");
    if (!keepScroll) document.body.style.overflow = "";
  }

  let toastTimer;
  function toast(msg) {
    const t = $("#toast"); t.textContent = msg; t.classList.add("show");
    clearTimeout(toastTimer); toastTimer = setTimeout(() => t.classList.remove("show"), 2200);
  }

  /* ---------- Events ---------- */
  function bind() {
    $("#menuBtn").onclick = () => open("#sideMenu");
    $("#cartBtn").onclick = () => open("#cartDrawer");
    $("#searchBtn").onclick = () => { open("#searchOverlay"); doSearch(""); setTimeout(() => $("#searchInput").focus(), 50); };
    $("#searchInput").addEventListener("input", (e) => doSearch(e.target.value));
    $("#backdrop").onclick = () => closeAll();
    $("#checkoutBtn").onclick = checkout;
    $("#loadMore").onclick = () => { saleShown += 6; renderSale(); };
    document.addEventListener("keydown", (e) => e.key === "Escape" && closeAll());

    document.addEventListener("click", (e) => {
      const t = e.target;
      const w = t.closest("[data-wish]");
      if (w) { e.stopPropagation(); toggleWish(+w.dataset.wish); return; }
      if (t.closest("[data-close]")) { closeAll(); return; }
      const cat = t.closest("[data-cat]");
      if (cat) { setCategory(cat.dataset.cat); closeAll(); return; }
      if (t.closest("[data-close-nav]")) { closeAll(); return; }
      const f = t.closest("[data-filter]");
      if (f) { setCategory(f.dataset.filter); return; }
      const so = t.closest("[data-open]");
      if (so) { openProduct(+so.dataset.open); return; }
      const q = t.closest("[data-qty]");
      if (q) { const i = cart[+q.dataset.qty]; i.qty = Math.max(1, i.qty + +q.dataset.d); saveCart(); return; }
      const r = t.closest("[data-remove]");
      if (r) { cart.splice(+r.dataset.remove, 1); saveCart(); return; }
      const card = t.closest(".card[data-id]");
      if (card) openProduct(+card.dataset.id);
    });

    // header shadow on scroll
    window.addEventListener("scroll", () => $(".header").classList.toggle("scrolled", scrollY > 10), { passive: true });
  }

  /* ---------- Init ---------- */
  renderBrand();
  renderHero();
  renderCategories();
  renderPromos();
  renderSale();
  renderNew();
  renderFeatures();
  renderCart();
  startCountdown();
  bind();
})();
