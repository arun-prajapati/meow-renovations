/* Moved out of an inline <script> so the page works under a CSP without 'unsafe-inline' (28 Dec 2026). */
      document.getElementById("yr").textContent = new Date().getFullYear();

      const nav = document.getElementById("nav");
      const onScroll = () => {
        if (window.scrollY > 12) {
          nav.classList.add("bg-bone/85", "backdrop-blur-md");
        } else {
          nav.classList.remove("bg-bone/85", "backdrop-blur-md");
        }
      };
      window.addEventListener("scroll", onScroll, { passive: true });
      onScroll();

      const io = new IntersectionObserver(
        (entries) => {
          entries.forEach((e) => {
            if (e.isIntersecting) {
              e.target.classList.add("in");
              io.unobserve(e.target);
            }
          });
        },
        { threshold: 0.12, rootMargin: "0px 0px -40px 0px" },
      );
      document.querySelectorAll(".reveal").forEach((el) => io.observe(el));

      document.querySelectorAll(".ba-wrap").forEach((wrap) => {
        const range = wrap.querySelector(".ba-range");
        const after = wrap.querySelector("[data-after]");
        const handle = wrap.querySelector("[data-handle]");
        const divider = wrap.querySelector("[data-divider]");
        const update = (v) => {
          after.style.clipPath = `inset(0 0 0 ${v}%)`;
          handle.style.left = v + "%";
          divider.style.left = v + "%";
        };
        range.addEventListener("input", (e) => update(e.target.value));
        update(range.value);
      });

      if (window.initBlogSection) window.initBlogSection();
      if (window.initPricingSection) window.initPricingSection();
      if (window.initReviewsSection) window.initReviewsSection();
    
