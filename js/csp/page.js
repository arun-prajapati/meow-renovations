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

      if (window.initBlogDetails) window.initBlogDetails();
    
