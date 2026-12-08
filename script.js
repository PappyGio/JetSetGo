
(() => {
  const $ = (selector, context=document) => context.querySelector(selector);
  const $$ = (selector, context=document) => [...context.querySelectorAll(selector)];

  // Mobile navigation: accessible toggle, staggered pop-open, close on link/outside/Escape.
  const header = $(".site-header");
  const nav = $(".nav-links");
  const menu = $(".menu-toggle");
  if (header && nav && menu) {
    const setMenu = (open) => {
      nav.classList.toggle("open", open);
      menu.setAttribute("aria-expanded", String(open));
      menu.setAttribute("aria-label", open ? "Close navigation menu" : "Open navigation menu");
      menu.classList.toggle("is-open", open);
    };
    menu.addEventListener("click", () => setMenu(menu.getAttribute("aria-expanded") !== "true"));
    nav.addEventListener("click", event => {
      if (event.target.closest("a")) setMenu(false);
    });
    document.addEventListener("click", event => {
      if (!header.contains(event.target)) setMenu(false);
    });
    document.addEventListener("keydown", event => {
      if (event.key === "Escape") setMenu(false);
    });
    window.addEventListener("resize", () => {
      if (window.innerWidth > 720) setMenu(false);
    });
    window.addEventListener("scroll", () => header.classList.toggle("scrolled", window.scrollY > 12), {passive:true});
  }

  // Mark the current page in the navigation.
  const currentPage = location.pathname.split("/").pop() || "index.html";
  $$("[data-nav]").forEach(link => {
    if (link.dataset.nav === currentPage) {
      link.classList.add("active");
      link.setAttribute("aria-current", "page");
    }
  });

  // Gentle scroll reveal, with reduced-motion support.
  const revealItems = $$(".hero-content, .section .container > *, .package-card, .service-item, .gallery-card, .review-card, .vision-mission article, .content-grid, .service-feature, .build-trip");
  revealItems.forEach((item, index) => {
    if (!item.hasAttribute("data-reveal")) item.setAttribute("data-reveal", "");
    item.style.transitionDelay = `${(index % 5) * 55}ms`;
  });
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (reduceMotion || !("IntersectionObserver" in window)) {
    revealItems.forEach(item => item.classList.add("visible"));
  } else {
    document.body.classList.add("motion-ready");
    const observer = new IntersectionObserver((entries, observerRef) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          observerRef.unobserve(entry.target);
        }
      });
    }, {threshold:0.12, rootMargin:"0px 0px -35px 0px"});
    revealItems.forEach(item => observer.observe(item));
  }

  // Confirmation modal for contact, booking, and review forms.
  const modal = $("#confirmation-modal");
  const message = $("#modal-message");
  const sendEmail = $("#send-email-link");
  let preparedMailto = "mailto:jetsetgotravels@gmail.com";
  const closeModal = () => {
    modal?.classList.remove("show");
    document.body.style.overflow = "";
  };
  const openModal = (subject, body, confirmationText) => {
    preparedMailto = `mailto:jetsetgotravels@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    if (sendEmail) sendEmail.href = preparedMailto;
    if (message) message.textContent = confirmationText || "Your inquiry has been prepared. Please send the email draft from your email app to complete your request.";
    modal?.classList.add("show");
    document.body.style.overflow = "hidden";
  };
  $$(".modal-close, .modal-close-action").forEach(button => button.addEventListener("click", closeModal));
  modal?.addEventListener("click", event => { if (event.target === modal) closeModal(); });
  document.addEventListener("keydown", event => { if (event.key === "Escape") closeModal(); });

  $$("[data-inquiry-form]").forEach(form => form.addEventListener("submit", event => {
    event.preventDefault();
    if (!form.reportValidity()) return;
    const data = new FormData(form);
    const lines = [...data.entries()].map(([key,value]) => `${key}: ${value}`).join("\n");
    const subject = form.classList.contains("booking-form") ? "Booking inquiry - Jet Set Go Travels" : "Travel inquiry - Jet Set Go Travels";
    openModal(subject, lines, "Thank you! Your inquiry details are ready in an email draft. Tap “Open email draft” and send it to complete your inquiry. This website does not automatically confirm a booking or process payment.");
  }));

  $$("[data-email-form]").forEach(form => form.addEventListener("submit", event => {
    event.preventDefault();
    if (!form.reportValidity()) return;
    const review = new FormData(form).get("review") || "";
    openModal("Travel review - Jet Set Go Travels", `Review: ${review}`, "Thank you for sharing your experience. Your review is ready in an email draft. Tap “Open email draft” to send it.");
    form.reset();
  }));

  // Preselect a package when a visitor clicks a package card.
  const packageSelect = $("#book-package");
  const requestedPackage = new URLSearchParams(location.search).get("package");
  const packageMap = {
    "cebu-heritage":"Cebu Heritage Tour — ₱1,299/person",
    "bohol-eco":"Bohol Eco-Tour — ₱6,499/person",
    "palawan-adventure":"Palawan Adventure Tour — ₱9,059/person",
    "albay-countryside":"Albay Countryside Tour — ₱8,599/person"
  };
  if (packageSelect && requestedPackage && packageMap[requestedPackage]) {
    packageSelect.value = packageMap[requestedPackage];
  }

  const year = $("#year");
  if (year) year.textContent = new Date().getFullYear();
})();
