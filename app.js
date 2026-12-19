(function () {
  const WHATSAPP_NUMBER = "918200149858";

  // Scroll Reveal
  const revealTargets = document.querySelectorAll(
    "main section, main .card, main .flip-card, main h1, main h2"
  );

  if ("IntersectionObserver" in window) {
    revealTargets.forEach((element) => element.classList.add("reveal-ready"));
    const revealObserver = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -8% 0px" }
    );
    revealTargets.forEach((element) => revealObserver.observe(element));
  }

  // Scroll Progress Indicator
  const progressBar = document.getElementById("scrollProgress");
  if (progressBar) {
    window.addEventListener(
      "scroll",
      () => {
        const scrollTop = document.documentElement.scrollTop || document.body.scrollTop;
        const scrollHeight = document.documentElement.scrollHeight - document.documentElement.clientHeight;
        const pct = scrollHeight > 0 ? (scrollTop / scrollHeight) * 100 : 0;
        progressBar.style.width = pct + "%";
      },
      { passive: true }
    );
  }

  // Mobile Drawer
  const menuBtn = document.getElementById("menuBtn");
  const drawer = document.getElementById("mobileDrawer");
  const backdrop = document.getElementById("drawerBackdrop");
  const closeBtn = document.getElementById("drawerClose");

  function setDrawer(open) {
    if (!menuBtn || !drawer || !backdrop) return;
    drawer.classList.toggle("open", open);
    drawer.setAttribute("aria-hidden", String(!open));
    backdrop.classList.toggle("hidden", !open);
    menuBtn.setAttribute("aria-expanded", String(open));
    if (open && closeBtn) closeBtn.focus();
    else if (!open) menuBtn.focus({ preventScroll: true });
  }

  if (menuBtn && drawer && backdrop) {
    menuBtn.addEventListener("click", () => setDrawer(!drawer.classList.contains("open")));
    if (closeBtn) closeBtn.addEventListener("click", () => setDrawer(false));
    backdrop.addEventListener("click", () => setDrawer(false));
  }

  // Learning Flip Cards
  document.querySelectorAll(".flip-card").forEach((card) => {
    card.addEventListener("click", () => {
      const flipped = card.classList.toggle("is-flipped");
      card.setAttribute("aria-pressed", String(flipped));
    });
  });

  // Certificate Lightbox Modal
  const certModal = document.getElementById("certLightboxModal");
  const certModalImg = document.getElementById("certModalImg");
  const certModalCaption = document.getElementById("certModalCaption");
  const certModalClose = document.getElementById("certModalClose");
  let lastTrigger = null;

  function openCertModal(src, caption, trigger) {
    if (!certModal || !certModalImg || !certModalCaption) return;
    lastTrigger = trigger || null;
    certModalImg.src = src;
    certModalImg.alt = caption;
    certModalCaption.textContent = caption;
    certModal.classList.remove("hidden");
    if (certModalClose) certModalClose.focus();
  }

  function closeCertModal() {
    if (!certModal) return;
    certModal.classList.add("hidden");
    if (lastTrigger) lastTrigger.focus({ preventScroll: true });
  }

  document.querySelectorAll("[data-cert-src]").forEach((btn) => {
    btn.addEventListener("click", () => {
      openCertModal(
        btn.getAttribute("data-cert-src") || "",
        btn.getAttribute("data-cert-caption") || "Certificate preview",
        btn
      );
    });
  });

  if (certModalClose) certModalClose.addEventListener("click", closeCertModal);
  if (certModal) {
    certModal.addEventListener("click", (e) => {
      if (e.target === certModal) closeCertModal();
    });
  }

  // Global Escape Key
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      if (certModal && !certModal.classList.contains("hidden")) closeCertModal();
      if (drawer && drawer.classList.contains("open")) setDrawer(false);
    }
  });

  // Contact Message Composer (opens WhatsApp with the drafted message)
  const contactForm = document.getElementById("contactForm");
  const formStatus = document.getElementById("formStatus");

  if (contactForm && formStatus) {
    contactForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const name = document.getElementById("senderName").value.trim();
      const topic = document.getElementById("senderTopic").value;
      const message = document.getElementById("senderMessage").value.trim();
      const formatted = `Hi Dhairya,\n\nName: ${name}\nTopic: ${topic}\nMessage: ${message}`;
      window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(formatted)}`, "_blank", "noopener,noreferrer");
      formStatus.textContent = "Opening WhatsApp with your drafted message.";
      formStatus.classList.remove("hidden");
    });
  }

  // Service Worker Registration
  if ("serviceWorker" in navigator) {
    window.addEventListener("load", () => {
      navigator.serviceWorker.register("/sw.js").catch(() => {});
    });
  }
})();
