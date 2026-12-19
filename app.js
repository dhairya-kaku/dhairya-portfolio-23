(function () {
  // Optional: set a dedicated public email here if you want the Contact form to launch mailto:
  const CONTACT_EMAIL = "";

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

  // Contact Message Composer (Copy-safe by default; optional mailto if CONTACT_EMAIL is set)
  const contactForm = document.getElementById("contactForm");
  const formStatus = document.getElementById("formStatus");

  if (contactForm && formStatus) {
    contactForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const name = document.getElementById("senderName").value.trim();
      const topic = document.getElementById("senderTopic").value;
      const message = document.getElementById("senderMessage").value.trim();
      const formatted = `Hi Dhairya,\n\nName: ${name}\nTopic: ${topic}\nMessage: ${message}`;

      if (CONTACT_EMAIL) {
        const subject = encodeURIComponent(`[Portfolio] ${topic} — ${name}`);
        const body = encodeURIComponent(formatted);
        window.location.href = `mailto:${CONTACT_EMAIL}?subject=${subject}&body=${body}`;
        formStatus.textContent = "Opening your email app with your drafted message.";
        formStatus.classList.remove("hidden");
        return;
      }

      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard
          .writeText(formatted)
          .then(() => {
            formStatus.textContent =
              "Message copied! Paste it into LinkedIn, GitHub, or Instagram to reach Dhairya.";
            formStatus.classList.remove("hidden");
          })
          .catch(() => {
            formStatus.textContent =
              "Copy is unavailable in this browser. Please send your note directly via LinkedIn or GitHub.";
            formStatus.classList.remove("hidden");
          });
      } else {
        formStatus.textContent =
          "Please reach out directly via LinkedIn, GitHub, or Instagram with your message.";
        formStatus.classList.remove("hidden");
      }
    });
  }

  // Service Worker Registration
  if ("serviceWorker" in navigator) {
    window.addEventListener("load", () => {
      navigator.serviceWorker.register("/sw.js").catch(() => {});
    });
  }
})();
