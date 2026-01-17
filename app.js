(() => {
  const modal = document.getElementById("about-modal");
  if (modal) {
    const openButtons = document.querySelectorAll("[data-modal-open]");
    const closeButtons = modal.querySelectorAll("[data-modal-close]");

    const openModal = () => {
      modal.classList.add("is-open");
      document.body.classList.add("no-scroll");
      modal.setAttribute("aria-hidden", "false");
    };

    const closeModal = () => {
      modal.classList.remove("is-open");
      document.body.classList.remove("no-scroll");
      modal.setAttribute("aria-hidden", "true");
    };

    openButtons.forEach((button) => {
      button.addEventListener("click", () => {
        openModal();
      });
    });

    closeButtons.forEach((button) => {
      button.addEventListener("click", () => {
        closeModal();
      });
    });

    modal.addEventListener("click", (event) => {
      if (event.target === modal) {
        closeModal();
      }
    });

    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape" && modal.classList.contains("is-open")) {
        closeModal();
      }
    });
  }

  const revealElements = document.querySelectorAll(".reveal");
  if (revealElements.length) {
    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReducedMotion) {
      revealElements.forEach((element) => element.classList.add("is-visible"));
    } else {
      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add("is-visible");
              observer.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.15 }
      );

      revealElements.forEach((element) => observer.observe(element));
    }
  }

  const filterButtons = document.querySelectorAll("[data-filter]");
  const techCards = document.querySelectorAll("[data-category]");

  if (filterButtons.length && techCards.length) {
    filterButtons.forEach((button) => {
      button.addEventListener("click", () => {
        const filter = button.getAttribute("data-filter");
        filterButtons.forEach((item) => item.classList.remove("is-active"));
        button.classList.add("is-active");

        techCards.forEach((card) => {
          const categories = (card.getAttribute("data-category") || "").split(" ");
          const shouldShow = filter === "all" || categories.includes(filter);
          card.classList.toggle("is-hidden", !shouldShow);
        });
      });
    });
  }

  const interactiveButtons = document.querySelectorAll(".button[data-interactive]");
  const feedbackTarget = document.getElementById("interaction-feedback");

  if (interactiveButtons.length) {
    interactiveButtons.forEach((button) => {
      button.addEventListener("click", () => {
        button.classList.remove("is-pressed");
        void button.offsetWidth;
        button.classList.add("is-pressed");

        const message = button.getAttribute("data-feedback");
        if (feedbackTarget && message) {
          feedbackTarget.textContent = message;
          feedbackTarget.classList.add("is-active");
          window.clearTimeout(feedbackTarget._timeoutId);
          feedbackTarget._timeoutId = window.setTimeout(() => {
            feedbackTarget.classList.remove("is-active");
          }, 1600);
        }
      });
    });
  }

  const scrollCta = document.getElementById("scroll-cta");
  if (scrollCta) {
    const toggleScrollCta = () => {
      const shouldShow = window.scrollY > 260;
      scrollCta.classList.toggle("is-visible", shouldShow);
    };

    window.addEventListener("scroll", toggleScrollCta, { passive: true });
    toggleScrollCta();
  }

  const visualTriggers = document.querySelectorAll("[data-visual]");
  if (visualTriggers.length) {
    const overlay = document.createElement("div");
    overlay.className = "visual-overlay";
    overlay.innerHTML = `
      <div class="visual-frame" role="dialog" aria-modal="true">
        <button class="visual-close" aria-label="إغلاق">×</button>
        <img class="visual-media" alt="" />
        <div class="visual-body">
          <h3></h3>
          <p></p>
        </div>
      </div>
    `;
    document.body.appendChild(overlay);

    const media = overlay.querySelector(".visual-media");
    const titleEl = overlay.querySelector(".visual-body h3");
    const descEl = overlay.querySelector(".visual-body p");
    const closeBtn = overlay.querySelector(".visual-close");

    const closeOverlay = () => {
      overlay.classList.remove("is-open");
    };

    visualTriggers.forEach((item) => {
      item.addEventListener("click", (e) => {
        e.preventDefault();
        const src = item.getAttribute("data-visual");
        const title = item.getAttribute("data-visual-title") || "تجربة بصرية";
        const desc = item.getAttribute("data-visual-desc") || "";
        media.src = src;
        media.alt = title;
        titleEl.textContent = title;
        descEl.textContent = desc;
        overlay.classList.add("is-open");
      });
    });

    overlay.addEventListener("click", (e) => {
      if (e.target === overlay) closeOverlay();
    });
    closeBtn.addEventListener("click", closeOverlay);
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && overlay.classList.contains("is-open")) closeOverlay();
    });
  }
})();
