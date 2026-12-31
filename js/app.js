/* =========================================================
   COURTSIDE — Application Controller & Event Wiring
   ========================================================= */
(function () {
  "use strict";

  const CS = window.CS;
  const { $, $$ } = CS;

  /* ---------- Overlays & Toast ---------- */
  let toastTimer = null;
  function showToast(message) {
    const el = $("#toast");
    el.innerHTML = `${CS.icon("check", "icon-sm")}<span>${CS.esc(message)}</span>`;
    el.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.remove("show"), 2400);
  }

  function openOverlay(selector) {
    closeAll(true);
    $(selector).classList.add("open");
    $("#backdrop").classList.add("open");
    document.body.classList.add("no-scroll");
  }

  function closeAll(keepScroll = false) {
    $$(".drawer.open, .modal.open, .search-overlay.open").forEach((el) => el.classList.remove("open"));
    $("#backdrop").classList.remove("open");
    if (!keepScroll) document.body.classList.remove("no-scroll");
  }

  /* ---------- Hero Slider ---------- */
  let slideIdx = 0;
  let slideTimer = null;

  function pad2(n) {
    return String(n).padStart(2, "0");
  }

  function goToSlide(index) {
    slideIdx = (index + SLIDES.length) % SLIDES.length;
    $("#heroTrack").style.transform = `translateX(-${slideIdx * 100}%)`;
    $$("#heroDots button").forEach((btn, i) => btn.classList.toggle("active", i === slideIdx));
    $("#heroCounter").innerHTML = `${pad2(slideIdx + 1)} <span>/ ${pad2(SLIDES.length)}</span>`;
    clearInterval(slideTimer);
    slideTimer = setInterval(() => goToSlide(slideIdx + 1), 5800);
  }

  function bindHero() {
    $("#heroPrev").addEventListener("click", () => goToSlide(slideIdx - 1));
    $("#heroNext").addEventListener("click", () => goToSlide(slideIdx + 1));
    $("#heroDots").addEventListener("click", (e) => {
      const btn = e.target.closest("[data-slide]");
      if (btn) goToSlide(Number(btn.dataset.slide));
    });

    let startX = null;
    const track = $("#heroTrack");
    track.addEventListener("touchstart", (e) => { startX = e.touches[0].clientX; }, { passive: true });
    track.addEventListener("touchend", (e) => {
      if (startX === null) return;
      const dx = e.changedTouches[0].clientX - startX;
      if (Math.abs(dx) > 45) goToSlide(slideIdx + (dx < 0 ? 1 : -1));
      startX = null;
    });

    goToSlide(0);
  }

  /* ---------- Countdown ---------- */
  function startCountdown() {
    const endTime = CS.getSaleEndTime();
    const tick = () => {
      let rem = Math.max(0, Math.floor((endTime - Date.now()) / 1000));
      const d = Math.floor(rem / 86400); rem %= 86400;
      const h = Math.floor(rem / 3600); rem %= 3600;
      const m = Math.floor(rem / 60);
      const s = rem % 60;
      $("#cdDays").textContent = pad2(d);
      $("#cdHours").textContent = pad2(h);
      $("#cdMins").textContent = pad2(m);
      $("#cdSecs").textContent = pad2(s);
    };
    tick();
    setInterval(tick, 1000);
  }

  /* ---------- Product Detail Flow ---------- */
  function openProduct(productId) {
    const ctx = CS.renderProductModal(productId);
    if (!ctx) return;
    let chosenSize = ctx.defaultSize;

    const sizeGrid = $("#pmSizeGrid");
    sizeGrid.addEventListener("click", (e) => {
      const btn = e.target.closest("[data-size]");
      if (!btn) return;
      $$(".size-btn", sizeGrid).forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      chosenSize = btn.dataset.size;
    });

    $("#pmAddBtn").addEventListener("click", () => {
      if (!chosenSize) {
        sizeGrid.classList.remove("shake");
        void sizeGrid.offsetWidth;
        sizeGrid.classList.add("shake");
        showToast("Pilih ukuran terlebih dahulu");
        return;
      }
      CS.addToCart(ctx.product.id, chosenSize, 1);
      CS.renderCart();
      const badge = $("#cartCount");
      badge.classList.remove("bump");
      void badge.offsetWidth;
      badge.classList.add("bump");
      closeAll();
      showToast("Ditambahkan ke keranjang");
    });

    openOverlay("#productModal");
  }

  /* ---------- Checkout Form Flow ---------- */
  function openCheckout() {
    const summary = CS.getCartSummary();
    if (!summary.items.length) return;
    CS.renderCheckoutSummary();
    $$(".field.invalid", $("#checkoutForm")).forEach((f) => f.classList.remove("invalid"));
    openOverlay("#checkoutModal");
  }

  function handleCheckoutSubmit(e) {
    e.preventDefault();
    const form = e.target;
    const fields = {
      name: form.buyerName.value.trim(),
      phone: form.buyerPhone.value.trim(),
      address: form.buyerAddress.value.trim(),
      payment: form.buyerPayment.value,
      note: form.buyerNote.value.trim(),
    };

    let valid = true;
    const check = (input, ok) => {
      const wrap = input.closest(".field");
      wrap.classList.toggle("invalid", !ok);
      if (!ok) valid = false;
    };
    check(form.buyerName, fields.name.length >= 2);
    check(form.buyerPhone, fields.phone.replace(/\D/g, "").length >= 9);
    check(form.buyerAddress, fields.address.length >= 10);
    if (!valid) return;

    const s = CS.getCartSummary();
    const itemLines = s.items.map(
      (item, i) => `${i + 1}. ${item.product.name} (#${item.product.sku})\n   Ukuran: ${item.size} | Qty: ${item.qty} | ${CS.rupiah(item.lineTotal)}`
    );

    let msg = `Halo ${STORE.name}, saya ingin melakukan pemesanan:\n\n`;
    msg += itemLines.join("\n") + "\n\n";
    msg += `Subtotal: ${CS.rupiah(s.subtotal)}\n`;
    if (s.discount > 0) msg += `Diskon Beli 2 Sale (20%): -${CS.rupiah(s.discount)}\n`;
    msg += `Total: ${CS.rupiah(s.grandTotal)}\n\n`;
    msg += `--- Data Pemesan ---\n`;
    msg += `Nama: ${fields.name}\n`;
    msg += `No. WA: ${fields.phone}\n`;
    msg += `Alamat: ${fields.address}\n`;
    msg += `Pembayaran: ${fields.payment}`;
    if (fields.note) msg += `\nCatatan: ${fields.note}`;

    window.open(`https://wa.me/${STORE.whatsapp}?text=${encodeURIComponent(msg)}`, "_blank", "noopener");
    closeAll();
    showToast("Mengarahkan ke WhatsApp...");
  }

  /* ---------- Filters ---------- */
  function applyFilters(next) {
    CS.state.filters = { ...CS.state.filters, ...next };
    CS.renderCatalog();
  }

  /* ---------- Global Event Binding ---------- */
  function bindEvents() {
    $("#menuBtn").addEventListener("click", () => openOverlay("#sideMenu"));
    $("#wishBtn").addEventListener("click", () => { CS.renderWishlist(); openOverlay("#wishDrawer"); });
    $("#cartBtn").addEventListener("click", () => { CS.renderCart(); openOverlay("#cartDrawer"); });
    $("#searchBtn").addEventListener("click", () => {
      openOverlay("#searchOverlay");
      CS.renderSearch($("#searchInput").value);
      setTimeout(() => $("#searchInput").focus(), 60);
    });
    $("#searchInput").addEventListener("input", (e) => CS.renderSearch(e.target.value));
    $("#backdrop").addEventListener("click", () => closeAll());
    $("#openCheckoutBtn").addEventListener("click", openCheckout);
    $("#checkoutForm").addEventListener("submit", handleCheckoutSubmit);

    $("#loadMoreSale").addEventListener("click", () => {
      CS.state.saleShown += 4;
      CS.renderSale();
    });

    $("#genderSelect").addEventListener("change", (e) => applyFilters({ gender: e.target.value }));
    $("#sortSelect").addEventListener("change", (e) => applyFilters({ sort: e.target.value }));

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") closeAll();
    });

    window.addEventListener("scroll", () => {
      $(".header").classList.toggle("scrolled", window.scrollY > 12);
    }, { passive: true });

    // Delegated clicks
    document.addEventListener("click", (e) => {
      const t = e.target;

      // Wishlist toggle
      const wishBtn = t.closest("[data-wish]");
      if (wishBtn) {
        e.stopPropagation();
        e.preventDefault();
        const id = Number(wishBtn.dataset.wish);
        const added = CS.toggleWish(id);
        CS.syncWishButtons(id);
        CS.renderWishBadge();
        if ($("#wishDrawer").classList.contains("open")) CS.renderWishlist();
        showToast(added ? "Disimpan ke wishlist" : "Dihapus dari wishlist");
        return;
      }

      // Close drawers / modals
      if (t.closest("[data-close]")) {
        closeAll();
        return;
      }

      // Help / Size Guide modal
      const helpBtn = t.closest("[data-help]");
      if (helpBtn) {
        e.preventDefault();
        if (CS.renderHelpModal(helpBtn.dataset.help)) {
          openOverlay("#helpModal");
        }
        return;
      }

      // Category chip in catalog
      const chip = t.closest("[data-cat-chip]");
      if (chip) {
        applyFilters({ category: chip.dataset.catChip });
        return;
      }

      // Apply structured filter (from hero slide or lookbook promo)
      const filterLink = t.closest("[data-apply-filter]");
      if (filterLink) {
        try {
          const parsed = JSON.parse(filterLink.dataset.applyFilter);
          applyFilters({ category: "all", gender: "all", sort: "newest", ...parsed });
        } catch {
          /* ignore invalid filter json */
        }
        closeAll();
        return;
      }

      // Category nav links
      const catLink = t.closest("[data-cat]");
      if (catLink) {
        applyFilters({ category: catLink.dataset.cat, gender: "all" });
        closeAll();
        return;
      }

      // Reset filters
      if (t.closest("[data-reset-filter]")) {
        applyFilters({ category: "all", gender: "all", sort: "newest" });
        closeAll();
        return;
      }

      // Side nav simple anchor close
      if (t.closest("[data-close-nav]")) {
        closeAll();
        return;
      }

      // Cart quantity
      const qtyBtn = t.closest("[data-qty]");
      if (qtyBtn) {
        CS.updateCartQty(Number(qtyBtn.dataset.qty), Number(qtyBtn.dataset.delta));
        CS.renderCart();
        return;
      }

      // Cart remove
      const remBtn = t.closest("[data-remove]");
      if (remBtn) {
        CS.removeFromCart(Number(remBtn.dataset.remove));
        CS.renderCart();
        showToast("Item dihapus dari keranjang");
        return;
      }

      // Open product detail
      const openEl = t.closest("[data-open]");
      if (openEl) {
        openProduct(Number(openEl.dataset.open));
      }
    });
  }

  /* ---------- Init ---------- */
  CS.renderBrand();
  CS.renderHero();
  CS.renderCategories();
  CS.renderPromos();
  CS.renderSale();
  CS.renderCatalog();
  CS.renderFeatures();
  CS.renderCart();
  CS.renderWishBadge();
  bindHero();
  startCountdown();
  bindEvents();
})();
