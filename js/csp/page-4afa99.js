/* Moved out of an inline <script> so the page works under a CSP without 'unsafe-inline' (28 Dec 2026). */
      document.getElementById("yr").textContent = new Date().getFullYear();

      const nav = document.getElementById("nav");
      const onScroll = () => {
        if (window.scrollY > 12) {
          nav.classList.add(
            "bg-bone/90",
            "backdrop-blur",
            "shadow-[0_1px_0_rgba(31,27,22,.06)]",
          );
        } else {
          nav.classList.remove(
            "bg-bone/90",
            "backdrop-blur",
            "shadow-[0_1px_0_rgba(31,27,22,.06)]",
          );
        }
      };
      window.addEventListener("scroll", onScroll, { passive: true });
      onScroll();

  const revealEls = document.querySelectorAll('.reveal');
  const revealIo = new IntersectionObserver((entries) => {
    entries.forEach((e) => {
      if (e.isIntersecting) {
        e.target.classList.add('in');
        revealIo.unobserve(e.target);
      }
    });
  }, { threshold: 0.08, rootMargin: '0px 0px -40px 0px' });
  revealEls.forEach((el) => revealIo.observe(el));

  if (window.initBlogListing) window.initBlogListing();
