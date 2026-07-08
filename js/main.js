const navbar = document.querySelector(".navbar");
const heroGrid = document.querySelector(".hero__grid");
const heroRing = document.querySelector(".hero__ring");
const toggle = document.querySelector(".menu-toggle");
const links = document.querySelector(".navbar__links");

let ticking = false;

const updateParallax = () => {
  const scrollY = window.scrollY;

  if (heroGrid) {
    heroGrid.style.transform = `translate3d(0, ${Math.min(scrollY * 0.08, 24)}px, 0)`;
  }

  if (heroRing) {
    heroRing.style.transform = `translate3d(0, ${Math.min(scrollY * 0.04, 16)}px, 0)`;
  }

  ticking = false;
};

const requestParallax = () => {
  if (!ticking) {
    window.requestAnimationFrame(updateParallax);
    ticking = true;
  }
};

window.addEventListener("scroll", () => {
  navbar?.classList.toggle("scrolled", window.scrollY > 50);
  requestParallax();
}, { passive: true });

window.addEventListener("load", () => {
  requestParallax();
});

toggle?.addEventListener("click", () => {
  links?.classList.toggle("open");
  const isOpen = links?.classList.contains("open");
  toggle.setAttribute("aria-expanded", String(isOpen));
});

links?.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    links.classList.remove("open");
    toggle?.setAttribute("aria-expanded", "false");
  });
});

const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
      }
    });
  },
  { threshold: 0.12 }
);

document.querySelectorAll(".fade-in").forEach((el) => observer.observe(el));
