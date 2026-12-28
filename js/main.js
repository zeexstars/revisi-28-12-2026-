/**
 * PANGSIT SODAAP - SCRIPT INTERAKTIF DRAFT REVISI
 * Disesuaikan dengan revisi data-revisi.js & draft-revisi.html.
 */

(function () {
  "use strict";

  const DATA = window.PANGSIT_SODAAP_DATA;
  if (!DATA) return;

  const WA_BASE = `https://wa.me/${DATA.brand.whatsappNumber}?text=`;

  function buildWaUrl(message) {
    return `${WA_BASE}${encodeURIComponent(message)}`;
  }

  function formatRupiah(num) {
    const rounded = Math.round(num);
    const sign = rounded < 0 ? "-" : "";
    return `${sign}Rp${Math.abs(rounded).toLocaleString("id-ID")}`;
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#039;");
  }

  /* ==================== 1. MOBILE NAV & ACTIVE SPY ==================== */
  const navToggle = document.getElementById("navToggle");
  const mainNav = document.getElementById("mainNav");
  const navLinks = document.querySelectorAll(".nav-link");

  if (navToggle && mainNav) {
    navToggle.addEventListener("click", () => {
      const isOpen = mainNav.classList.toggle("open");
      navToggle.setAttribute("aria-expanded", String(isOpen));
    });

    navLinks.forEach((link) => {
      link.addEventListener("click", () => {
        mainNav.classList.remove("open");
        navToggle.setAttribute("aria-expanded", "false");
      });
    });
  }

  const sections = document.querySelectorAll("main section[id]");
  window.addEventListener(
    "scroll",
    () => {
      const scrollY = window.scrollY + 120;
      sections.forEach((sec) => {
        const top = sec.offsetTop;
        const height = sec.offsetHeight;
        const id = sec.getAttribute("id");
        if (scrollY >= top && scrollY < top + height) {
          navLinks.forEach((l) => {
            l.classList.toggle("active", l.getAttribute("href") === `#${id}`);
          });
        }
      });
    },
    { passive: true }
  );

  /* ==================== 2. SINKRON LINK WHATSAPP UTAMA ==================== */
  const heroWaCta = document.getElementById("heroWaCta");
  const bottomWaCta = document.getElementById("bottomWaCta");
  const floatingWaBtn = document.getElementById("floatingWaBtn");
  if (heroWaCta) heroWaCta.href = buildWaUrl(DATA.whatsappMessages.hero);
  if (bottomWaCta) bottomWaCta.href = buildWaUrl(DATA.whatsappMessages.bottomCta);
  if (floatingWaBtn) floatingWaBtn.href = buildWaUrl(DATA.whatsappMessages.floating);

  /* ==================== 3. RENDER PAKET KEMITRAAN (WA UNIK PER PAKET) ==================== */
  const packagesGrid = document.getElementById("packagesGrid");
  if (packagesGrid) {
    packagesGrid.innerHTML = DATA.packages
      .map(
        (pkg) => `
        <article class="package-card ${pkg.featured ? "featured" : ""}">
          ${pkg.badge ? `<span class="package-badge">${escapeHtml(pkg.badge)}</span>` : ""}
          <span class="package-booths">${escapeHtml(pkg.booths)}</span>
          <h3 class="package-name">${escapeHtml(pkg.name)}</h3>
          <div class="package-price">${escapeHtml(pkg.price)}</div>
          <div class="package-meta">${escapeHtml(pkg.term)}</div>
          <p class="package-summary">${escapeHtml(pkg.summary)}</p>
          <ul class="package-features">
            ${pkg.features.map((f) => `<li>${escapeHtml(f)}</li>`).join("")}
          </ul>
          <a
            href="${buildWaUrl(pkg.waMessage)}"
            target="_blank"
            rel="noopener noreferrer"
            class="btn ${pkg.featured ? "btn-yellow" : "btn-pink"} btn-lg btn-block"
          >
            Konsultasi ${escapeHtml(pkg.name)} via WA
          </a>
        </article>
      `
      )
      .join("");
  }

  /* ==================== 4. RENDER RINCIAN FASILITAS ==================== */
  const facilityAccordion = document.getElementById("facilityAccordion");
  if (facilityAccordion) {
    facilityAccordion.innerHTML = DATA.facilityCategories
      .map(
        (cat, idx) => `
        <div class="facility-item ${idx < 2 ? "open" : ""}">
          <button type="button" class="facility-trigger" aria-expanded="${idx < 2 ? "true" : "false"}">
            <span class="facility-trigger-left">
              <span class="facility-code">${escapeHtml(cat.code)}</span>
              <span class="facility-title">${escapeHtml(cat.title)}</span>
            </span>
            <span class="facility-count">${escapeHtml(cat.count)}</span>
          </button>
          <div class="facility-body">
            ${cat.note ? `<div class="facility-inline-alert">${escapeHtml(cat.note)}</div>` : ""}
            <ul>
              ${cat.items.map((item) => `<li>${escapeHtml(item)}</li>`).join("")}
            </ul>
          </div>
        </div>
      `
      )
      .join("");

    facilityAccordion.querySelectorAll(".facility-trigger").forEach((btn) => {
      btn.addEventListener("click", () => {
        const parent = btn.closest(".facility-item");
        const isOpen = parent.classList.toggle("open");
        btn.setAttribute("aria-expanded", String(isOpen));
      });
    });
  }

  /* ==================== 5. RENDER SIMULASI, BIAYA OPERASIONAL & PENDAMPINGAN ==================== */
  const scenariosGrid = document.getElementById("scenariosGrid");
  if (scenariosGrid) {
    scenariosGrid.innerHTML = DATA.partnershipSystem.scenarios
      .map(
        (sc) => `
        <article class="scenario-card ${sc.featured ? "featured" : ""}">
          <span class="scenario-badge">${escapeHtml(sc.badge)}</span>
          <h3>${sc.portionsPerDay} Porsi / Hari</h3>
          <div class="scenario-meta">${escapeHtml(sc.monthlyPortions)} • Omzet ${escapeHtml(sc.monthlyRevenue)}</div>
          <div class="scenario-profit-label">${escapeHtml(sc.highlightLabel)}</div>
          <div class="scenario-profit">${escapeHtml(sc.highlightValue)}</div>
          <p class="scenario-note">${escapeHtml(sc.note)}</p>
        </article>
      `
      )
      .join("");
  }

  const centralSupportList = document.getElementById("centralSupportList");
  if (centralSupportList && Array.isArray(DATA.partnershipSystem.centralSupportList)) {
    centralSupportList.innerHTML = DATA.partnershipSystem.centralSupportList
      .map((item) => `<li>${escapeHtml(item)}</li>`)
      .join("");
  }

  const monthlyCostList = document.getElementById("monthlyCostList");
  if (monthlyCostList) {
    monthlyCostList.innerHTML = DATA.partnershipSystem.monthlyCostBreakdown
      .map(
        (row) => `
        <li>
          <span>${escapeHtml(row.label)}</span>
          <strong>${escapeHtml(row.amount)}</strong>
        </li>
      `
      )
      .join("");
  }

  const simPortions = document.getElementById("simPortions");
  const simPortionsVal = document.getElementById("simPortionsVal");
  const simServiceYear = document.getElementById("simServiceYear");
  const simPrice = document.getElementById("simPrice");
  const simHppPerPortion = document.getElementById("simHppPerPortion");
  const simDailyRevenue = document.getElementById("simDailyRevenue");
  const simMonthlyRevenue = document.getElementById("simMonthlyRevenue");
  const simMonthlyHpp = document.getElementById("simMonthlyHpp");
  const simTotalCost = document.getElementById("simTotalCost");
  const simNetEstimate = document.getElementById("simNetEstimate");

  function updateSimulator() {
    if (!simPortions || !simPrice || !simHppPerPortion || !simServiceYear) return;
    const portionsPerDay = Number(simPortions.value) || 0;
    const price = Number(simPrice.value) || 0;
    const hpp = Number(simHppPerPortion.value) || 0;
    const serviceFee = Number(simServiceYear.value) || 300000;
    const monthlyCost = DATA.partnershipSystem.estimatedCostMonthly;
    const operatingDays = DATA.partnershipSystem.operatingDaysPerMonth || 26;

    if (simPortionsVal) simPortionsVal.textContent = String(portionsPerDay);

    const dailyRevenue = portionsPerDay * price;
    const monthlyPortions = portionsPerDay * operatingDays;
    const revenue = monthlyPortions * price;
    const totalHpp = monthlyPortions * hpp;
    const totalOperatingAndService = monthlyCost + serviceFee;
    const net = revenue - totalHpp - totalOperatingAndService;

    if (simDailyRevenue) simDailyRevenue.textContent = formatRupiah(dailyRevenue);
    if (simMonthlyRevenue) simMonthlyRevenue.textContent = formatRupiah(revenue);
    if (simMonthlyHpp) simMonthlyHpp.textContent = formatRupiah(totalHpp);
    if (simTotalCost) simTotalCost.textContent = formatRupiah(totalOperatingAndService);
    if (simNetEstimate) simNetEstimate.textContent = formatRupiah(net);
  }

  [simPortions, simServiceYear, simPrice, simHppPerPortion].forEach((el) => {
    if (el) el.addEventListener("input", updateSimulator);
  });
  updateSimulator();

  /* ==================== 6. RENDER MENU PRODUK & SPOTLIGHT MENU BARU ==================== */
  const newMenuSpotlightGrid = document.getElementById("newMenuSpotlightGrid");
  const menuGrid = document.getElementById("menuGrid");
  const menuTabs = document.querySelectorAll("#menuCategoryTabs .filter-tab");
  let activeMenuCat = "Semua";

  function renderNewMenuSpotlight() {
    if (!newMenuSpotlightGrid) return;
    const newItems = DATA.menus.filter((m) => Boolean(m.isNew));
    newMenuSpotlightGrid.innerHTML = newItems
      .map((item, index) => {
        const waMsg = `Halo Pangsit Sodaap, saya tertarik mencoba/menanyakan menu baru ${item.name} (${item.priceDisplay}).`;
        return `
          <article class="launch-card">
            <span class="launch-ribbon" aria-hidden="true">NEW #${index + 1}</span>
            <div class="launch-card-media" data-zoom-menu="${escapeHtml(item.id)}" role="button" tabindex="0" aria-label="Perbesar foto ${escapeHtml(item.name)}">
              <img src="${escapeHtml(item.image)}" alt="${escapeHtml(item.imageAlt)}" loading="lazy" decoding="async" />
              <span class="launch-sparkle launch-sparkle-1" aria-hidden="true">✦</span>
              <span class="launch-sparkle launch-sparkle-2" aria-hidden="true">✦</span>
            </div>
            <div class="launch-card-body">
              <span class="launch-cat-tag">${escapeHtml(item.category)} • ${escapeHtml(item.sizeLabel)}</span>
              <h3 class="launch-card-title">${escapeHtml(item.name)}</h3>
              <p class="launch-card-desc">${escapeHtml(item.description)}</p>
              <div class="launch-price-row">
                <span class="launch-price-pill">${escapeHtml(item.priceDisplay)}</span>
              </div>
              <a
                href="${buildWaUrl(waMsg)}"
                target="_blank"
                rel="noopener noreferrer"
                class="btn btn-pink btn-sm btn-block"
              >
                Pesan Menu Baru via WA
              </a>
            </div>
          </article>
        `;
      })
      .join("");

    newMenuSpotlightGrid.querySelectorAll("[data-zoom-menu]").forEach((mediaEl) => {
      const id = mediaEl.getAttribute("data-zoom-menu");
      const found = DATA.menus.find((m) => m.id === id);
      if (!found) return;
      const openItem = () =>
        openLightbox({
          image: found.image,
          category: `Menu Baru • ${found.category}`,
          title: `${found.name} (${found.priceDisplay})`,
          caption: found.description
        });
      mediaEl.addEventListener("click", openItem);
      mediaEl.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          openItem();
        }
      });
    });
  }

  renderNewMenuSpotlight();

  function renderMenus() {
    if (!menuGrid) return;
    const items = DATA.menus.filter((m) => {
      if (activeMenuCat === "Semua") return true;
      if (activeMenuCat === "Menu Baru") return Boolean(m.isNew);
      return m.category === activeMenuCat;
    });

    if (items.length === 0) {
      menuGrid.innerHTML = `
        <article class="menu-empty-card">
          <h3>Belum Ada Menu di Kategori Ini</h3>
          <p>Silakan pilih kategori menu lainnya di atas.</p>
        </article>
      `;
      return;
    }

    menuGrid.innerHTML = items
      .map((item) => {
        const waMsg = `Halo Pangsit Sodaap, saya ingin memesan ${item.name} (${item.priceDisplay}).`;
        return `
          <article class="menu-card">
            <div class="menu-card-media">
              <img src="${escapeHtml(item.image)}" alt="${escapeHtml(item.imageAlt)}" loading="lazy" decoding="async" />
              <span class="menu-badge">${escapeHtml(item.badge)}</span>
            </div>
            <div class="menu-card-body">
              <span class="menu-cat-label">${escapeHtml(item.category)} • ${escapeHtml(item.sizeLabel)}</span>
              <h3 class="menu-card-title">${escapeHtml(item.name)}</h3>
              <p class="menu-card-desc">${escapeHtml(item.description)}</p>
              <div class="menu-card-price">${escapeHtml(item.priceDisplay)}</div>
              <a
                href="${buildWaUrl(waMsg)}"
                target="_blank"
                rel="noopener noreferrer"
                class="btn btn-outline-pink btn-sm btn-block"
              >
                Pesan
              </a>
            </div>
          </article>
        `;
      })
      .join("");
  }

  menuTabs.forEach((tab) => {
    tab.addEventListener("click", () => {
      menuTabs.forEach((t) => t.classList.remove("active"));
      tab.classList.add("active");
      activeMenuCat = tab.getAttribute("data-category") || "Semua";
      renderMenus();
    });
  });

  renderMenus();

  /* ==================== 7. GALERI, HALAL & LIGHTBOX ==================== */
  const galleryGrid = document.getElementById("galleryGrid");
  const lightboxModal = document.getElementById("lightboxModal");
  const lightboxImg = document.getElementById("lightboxImg");
  const lightboxCat = document.getElementById("lightboxCat");
  const lightboxTitle = document.getElementById("lightboxTitle");
  const lightboxDesc = document.getElementById("lightboxDesc");
  const lightboxClose = document.getElementById("lightboxClose");
  const lightboxBackdrop = document.getElementById("lightboxBackdrop");

  function openLightbox(item) {
    if (!lightboxModal) return;
    lightboxImg.src = item.image;
    lightboxImg.alt = item.title;
    lightboxCat.textContent = item.category;
    lightboxTitle.textContent = item.title;
    lightboxDesc.textContent = item.caption;
    lightboxModal.hidden = false;
  }

  function closeLightbox() {
    if (!lightboxModal) return;
    lightboxModal.hidden = true;
  }

  if (lightboxClose) lightboxClose.addEventListener("click", closeLightbox);
  if (lightboxBackdrop) lightboxBackdrop.addEventListener("click", closeLightbox);
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") closeLightbox();
  });

  const halalPages = {
    "1": {
      image: "assets/images/sertifikat-halal-hal-1.png",
      category: "Sertifikat Halal BPJPH • Halaman 1",
      title: "Sertifikat Halal Resmi — ID36110068124290526",
      caption:
        "Diterbitkan 13 Mei 2026 atas nama pelaku usaha BAIKOMARULLAH SUPRIATNA untuk jenis produk Penyediaan makanan dan minuman dengan pengolahan."
    },
    "2": {
      image: "assets/images/sertifikat-halal-hal-2.png",
      category: "Lampiran Sertifikat Halal • Halaman 2",
      title: "Lampiran Daftar Produk — ID36110068124290526",
      caption:
        "Daftar produk pada lampiran: (1) PANGSIT SODAAP | SODAAP.IND dan (2) PANGSIT SODAAP NORI | SODAAP.IND."
    }
  };

  document.querySelectorAll("[data-halal-preview]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const pageNum = btn.getAttribute("data-halal-preview") || "1";
      const doc = halalPages[pageNum];
      if (doc) openLightbox(doc);
    });
  });

  const menuPosterPreviewBtn = document.getElementById("menuPosterPreviewBtn");
  if (menuPosterPreviewBtn) {
    menuPosterPreviewBtn.addEventListener("click", () => {
      openLightbox({
        image: "assets/images/menu-utama-terbaru.jpg",
        category: "Desain Menu Utama Terbaru Pangsit Sodaap",
        title: "Menu Pangsit Sodaap Terbaru — Dari Tigaraksa Untuk Semua",
        caption:
          "Signature Menu, Menu Pangsit (termasuk NEW! Jamur, NEW! Keju & Kuah Kaldu Ayam), Pilihan Penyajian Rebus/Goreng, dan Extra Topping."
      });
    });
  }

  if (galleryGrid) {
    galleryGrid.innerHTML = DATA.gallery
      .map(
        (item) => `
        <article class="gallery-card" data-gallery-id="${escapeHtml(item.id)}" tabindex="0" role="button">
          <div class="gallery-thumb">
            <img src="${escapeHtml(item.image)}" alt="${escapeHtml(item.title)}" loading="lazy" decoding="async" />
          </div>
          <div class="gallery-meta">
            <span class="gallery-cat">${escapeHtml(item.category)}</span>
            <h3>${escapeHtml(item.title)}</h3>
            <p>${escapeHtml(item.caption)}</p>
          </div>
        </article>
      `
      )
      .join("");

    galleryGrid.querySelectorAll(".gallery-card").forEach((card) => {
      const id = card.getAttribute("data-gallery-id");
      const found = DATA.gallery.find((g) => g.id === id);
      if (!found) return;
      card.addEventListener("click", () => openLightbox(found));
      card.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          openLightbox(found);
        }
      });
    });
  }

  /* ==================== 8. RENDER 2 OUTLET AKTIF ==================== */
  const outletGrid = document.getElementById("outletGrid");
  if (outletGrid) {
    outletGrid.innerHTML = DATA.outlets
      .map(
        (outlet) => `
        <article class="outlet-card">
          <div>
            <span class="outlet-status">${escapeHtml(outlet.status)}</span>
            <h3>${escapeHtml(outlet.name)}</h3>
            <p class="outlet-detail"><strong>Area:</strong> ${escapeHtml(outlet.area)}</p>
            <p class="outlet-detail"><strong>Jam Operasional:</strong> ${escapeHtml(outlet.hours)}</p>
          </div>
          <div class="outlet-actions">
            <a
              href="${escapeHtml(outlet.mapsUrl)}"
              target="_blank"
              rel="noopener noreferrer"
              class="btn btn-pink btn-sm"
            >
              Lihat Lokasi (Google Maps)
            </a>
          </div>
        </article>
      `
      )
      .join("");
  }

  /* ==================== 9. RENDER FAQ ==================== */
  const faqList = document.getElementById("faqList");
  if (faqList) {
    faqList.innerHTML = DATA.faqs
      .map(
        (faq, idx) => `
        <div class="faq-item ${idx === 0 ? "open" : ""}">
          <button type="button" class="faq-question" aria-expanded="${idx === 0 ? "true" : "false"}">
            <span>${escapeHtml(faq.question)}</span>
            <span class="faq-icon" aria-hidden="true">+</span>
          </button>
          <div class="faq-answer" style="${idx === 0 ? "max-height: 320px;" : ""}">
            <p>${escapeHtml(faq.answer)}</p>
          </div>
        </div>
      `
      )
      .join("");

    faqList.querySelectorAll(".faq-item").forEach((item) => {
      const btn = item.querySelector(".faq-question");
      const ans = item.querySelector(".faq-answer");
      btn.addEventListener("click", () => {
        const isOpen = item.classList.contains("open");
        faqList.querySelectorAll(".faq-item").forEach((other) => {
          other.classList.remove("open");
          other.querySelector(".faq-question").setAttribute("aria-expanded", "false");
          other.querySelector(".faq-answer").style.maxHeight = null;
        });
        if (!isOpen) {
          item.classList.add("open");
          btn.setAttribute("aria-expanded", "true");
          ans.style.maxHeight = `${ans.scrollHeight + 24}px`;
        }
      });
    });
  }
})();
