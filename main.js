

document.addEventListener("DOMContentLoaded", function () {

  /* ── HERO SLIDESHOW ── */
  const track = document.getElementById("slidesTrack");
  if (track) {
    const dots = document.querySelectorAll(".dot");
    const bar = document.getElementById("progressBar");
    const TOTAL = document.querySelectorAll(".slide").length;
    const INTERVAL = 5000;
    let current = 0, autoTimer;

    function goTo(idx) {
      current = (idx + TOTAL) % TOTAL;
      track.style.transform = "translateX(-" + current * 100 + "%)";
      dots.forEach((d, i) => d.classList.toggle("active", i === current));
      animateBar();
    }
    function animateBar() {
      if (!bar) return;
      bar.style.transition = "none"; bar.style.width = "0%";
      requestAnimationFrame(() => requestAnimationFrame(() => {
        bar.style.transition = "width " + INTERVAL + "ms linear";
        bar.style.width = "100%";
      }));
    }
    function startAuto() {
      clearInterval(autoTimer);
      autoTimer = setInterval(() => goTo(current + 1), INTERVAL);
      animateBar();
    }

    const prev = document.getElementById("prevBtn");
    const next = document.getElementById("nextBtn");
    if (prev) prev.addEventListener("click", () => { goTo(current - 1); startAuto(); });
    if (next) next.addEventListener("click", () => { goTo(current + 1); startAuto(); });
    dots.forEach(d => d.addEventListener("click", () => { goTo(+d.dataset.index); startAuto(); }));

    const hero = document.getElementById("hero");
    if (hero) {
      let tx = 0;
      hero.addEventListener("touchstart", e => { tx = e.touches[0].clientX; }, { passive: true });
      hero.addEventListener("touchend", e => {
        const dx = e.changedTouches[0].clientX - tx;
        if (Math.abs(dx) > 40) { goTo(dx < 0 ? current + 1 : current - 1); startAuto(); }
      }, { passive: true });
    }
    startAuto();
  }

  /* ── DETAIL PAGE: GALLERY THUMBS ── */
  document.querySelectorAll(".gallery-thumbs img").forEach(thumb => {
    thumb.addEventListener("click", () => {
      const main = thumb.closest(".detail-gallery").querySelector(".gallery-main img");
      main.src = thumb.src;
      thumb.closest(".gallery-thumbs").querySelectorAll("img").forEach(t => t.classList.remove("active"));
      thumb.classList.add("active");
    });
  });

  /* ── DETAIL PAGE: SIZE SELECTOR ── */
  document.querySelectorAll(".size-btn:not(.sold-out)").forEach(btn => {
    btn.addEventListener("click", () => {
      btn.closest(".size-grid").querySelectorAll(".size-btn").forEach(b => b.classList.remove("active"));
      btn.classList.add("active");
    });
  });

  /* ── DETAIL PAGE: ACCORDION ── */
  document.querySelectorAll(".accordion-btn").forEach(btn => {
    btn.addEventListener("click", () => {
      const item = btn.closest(".accordion-item");
      const isOpen = item.classList.contains("open");
      document.querySelectorAll(".accordion-item").forEach(i => i.classList.remove("open"));
      if (!isOpen) item.classList.add("open");
      btn.querySelector(".acc-icon").textContent = item.classList.contains("open") ? "−" : "+";
    });
  });

  /* ── CART PAGE: QTY CONTROLS ── */
  document.querySelectorAll(".qty-ctrl").forEach(ctrl => {
    const span = ctrl.querySelector("span");
    ctrl.querySelector(".qty-minus").addEventListener("click", () => {
      let v = parseInt(span.textContent);
      if (v > 1) span.textContent = v - 1;
      updateCartTotals();
    });
    ctrl.querySelector(".qty-plus").addEventListener("click", () => {
      span.textContent = parseInt(span.textContent) + 1;
      updateCartTotals();
    });
  });

  function updateCartTotals() {
    let sub = 0;
    document.querySelectorAll(".cart-row").forEach(row => {
      const priceEl = row.querySelector(".cart-item-price");
      const qty = parseInt(row.querySelector(".qty-ctrl span")?.textContent || 1);
      const unitPrice = parseFloat(row.dataset.price || 0);
      const total = unitPrice * qty;
      if (priceEl) priceEl.textContent = "$" + total.toFixed(2);
      sub += total;
    });
    const subEl = document.getElementById("subtotal");
    const totalEl = document.getElementById("order-total");
    const shipping = 0;
    if (subEl) subEl.textContent = "$" + sub.toFixed(2);
    if (totalEl) totalEl.textContent = "$" + (sub + shipping).toFixed(2);
  }

  /* ── CART PAGE: REMOVE ITEM ── */
  document.querySelectorAll(".c-remove").forEach(btn => {
    btn.addEventListener("click", () => {
      btn.closest(".cart-row").remove();
      updateCartTotals();
    });
  });

  /* ── QUICK ADD BUTTON ── */
  document.querySelectorAll(".quick-add").forEach(btn => {
    btn.addEventListener("click", (e) => {
      e.stopPropagation();
      btn.textContent = "Added!";
      btn.style.background = "#000"; btn.style.color = "#fff";
      setTimeout(() => { btn.textContent = "Quick Add"; btn.style.background = ""; btn.style.color = ""; }, 1500);
    });
  });

});
