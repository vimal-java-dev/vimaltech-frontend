/* ===== global.js ===== */
document.addEventListener("DOMContentLoaded", () => {
  /* ============================
     Scroll-to-Top Button
  ============================ */
  const scrollTopBtn = document.getElementById("scrollTopBtn");

  if (scrollTopBtn) {
    window.addEventListener("scroll", () => {
      if (document.documentElement.scrollTop > 150) {
        scrollTopBtn.classList.add("show");
      } else {
        scrollTopBtn.classList.remove("show");
      }
    }); //

    scrollTopBtn.addEventListener("click", () => {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }); //
  }

  /* ============================
     Hamburger Menu Controller
  ============================ */

  const hamburger = document.getElementById("hamburger");
  const navLinks = document.getElementById("nav-links");

  if (hamburger && navLinks) {

    // Open / Close menu
    hamburger.addEventListener("click", () => {
      const isOpen = hamburger.classList.toggle("active");

      navLinks.classList.toggle("active", isOpen);

      hamburger.setAttribute("aria-expanded", String(isOpen));
    });

    // Close menu when a navigation link is selected
    navLinks.querySelectorAll("a").forEach((link) => {

      link.addEventListener("click", () => {

        // Allow dropdown toggles to work normally
        if (link.classList.contains("dropdown-toggle")) return;

        hamburger.classList.remove("active");
        navLinks.classList.remove("active");

        hamburger.setAttribute("aria-expanded", "false");
        hamburger.setAttribute("aria-label", "Open navigation menu");

      });

    });

    // Close menu using Escape key
    document.addEventListener("keydown", (event) => {

      if (event.key === "Escape") {

        hamburger.classList.remove("active");
        navLinks.classList.remove("active");

        hamburger.setAttribute("aria-expanded", "false");
        hamburger.setAttribute("aria-label", "Open navigation menu");

      }

    });

    // Close menu when switching to desktop width
    window.addEventListener("resize", () => {

      if (window.innerWidth > 1024) {

        hamburger.classList.remove("active");
        navLinks.classList.remove("active");

        hamburger.setAttribute("aria-expanded", "false");
        hamburger.setAttribute("aria-label", "Open navigation menu");

      }

    });

  }

  /* ============================
     Fade-In Animation on Scroll with Perfect Cascade & Staggered Delay
  ============================ */
  const faders = document.querySelectorAll(".fade-in");

  if (faders.length) {
    const appearOptions = {
      threshold: 0.2,
      rootMargin: "0px 0px -50px 0px",
    };

    const appearOnScroll = new IntersectionObserver((entries, observer) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;

        // Get the index of this element in the NodeList
        const i = Array.from(faders).indexOf(entry.target);

        // Set animation delay dynamically for cascading effect
        entry.target.style.animationDelay = `${i * 150}ms`;
        entry.target.classList.add("visible");

        observer.unobserve(entry.target); // stop observing once visible
      });
    }, appearOptions);

    // Observe each .fade-in element
    faders.forEach((fader) => appearOnScroll.observe(fader));
  }
});