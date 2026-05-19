const sections = [...document.querySelectorAll(".panel")];
const dots = [...document.querySelectorAll(".dot")];
const revealItems = [...document.querySelectorAll(".reveal")];
const scrollContainer = document.querySelector("main");

const activateDot = (sectionId) => {
  dots.forEach((dot) => {
    dot.classList.toggle("is-active", dot.dataset.target === sectionId);
  });
};

const sectionObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        activateDot(entry.target.id);
      }
    });
  },
  {
    threshold: 0.6,
  }
);

sections.forEach((section) => sectionObserver.observe(section));

const revealObserver = new IntersectionObserver(
  (entries, observer) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      }
    });
  },
  {
    threshold: 0.22,
    rootMargin: "0px 0px -9% 0px",
  }
);

revealItems.forEach((item, idx) => {
  item.style.transitionDelay = `${Math.min(idx * 40, 260)}ms`;
  revealObserver.observe(item);
});

let ticking = false;
const applyParallax = () => {
  if (ticking) {
    return;
  }

  ticking = true;
  requestAnimationFrame(() => {
    sections.forEach((section) => {
      const rect = section.getBoundingClientRect();
      const offset = (rect.top / window.innerHeight) * -24;
      section.style.setProperty("--parallax-y", `${offset.toFixed(2)}px`);
    });
    ticking = false;
  });
};

if (scrollContainer) {
  scrollContainer.addEventListener("scroll", applyParallax, { passive: true });
}
window.addEventListener("resize", applyParallax);
applyParallax();
