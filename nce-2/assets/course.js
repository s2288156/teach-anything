const toc = document.querySelector(".toc");
const toTop = document.querySelector(".to-top");
const lightbox = document.querySelector(".lightbox");
const lightboxImage = document.querySelector(".lightbox-image");
const lightboxCaption = document.querySelector(".lightbox-caption");
const lightboxClose = document.querySelector(".lightbox-close");
const answers = [...document.querySelectorAll("details.answer")];
let printAnswerStates = [];

function closeLightbox() {
  if (!lightbox) return;
  if (typeof lightbox.close === "function") lightbox.close();
  else lightbox.removeAttribute("open");
}

if (toc && window.matchMedia("(max-width: 61.999rem)").matches) {
  toc.open = false;
}

if (toTop) {
  const updateToTop = () => {
    toTop.classList.toggle("is-visible", window.scrollY > 600);
  };
  window.addEventListener("scroll", updateToTop, { passive: true });
  updateToTop();
  toTop.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });
}

const tocLinks = [...document.querySelectorAll(".toc a[href^='#']")];
const sections = tocLinks
  .map((link) => document.getElementById(link.getAttribute("href").slice(1)))
  .filter(Boolean);

if ("IntersectionObserver" in window && sections.length) {
  const bySection = new Map();
  for (const link of tocLinks) {
    bySection.set(link.getAttribute("href").slice(1), link);
  }

  const observer = new IntersectionObserver(
    (entries) => {
      const visible = entries
        .filter((entry) => entry.isIntersecting)
        .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
      if (!visible.length) return;

      for (const link of tocLinks) link.removeAttribute("aria-current");
      const active = bySection.get(visible[0].target.id);
      if (active) active.setAttribute("aria-current", "location");
    },
    { rootMargin: "-10% 0px -70% 0px", threshold: 0 }
  );

  sections.forEach((section) => observer.observe(section));
}

for (const link of document.querySelectorAll("[data-lightbox]")) {
  link.addEventListener("click", (event) => {
    if (!lightbox || !lightboxImage) return;
    event.preventDefault();
    const image = link.querySelector("img");
    if (!image) return;
    lightboxImage.src = image.currentSrc || image.src;
    lightboxImage.alt = image.alt;
    lightboxCaption.textContent = link.dataset.caption || image.alt;
    if (typeof lightbox.showModal === "function") {
      lightbox.showModal();
    } else {
      lightbox.setAttribute("open", "");
    }
  });
}

if (lightboxClose && lightbox) {
  lightboxClose.addEventListener("click", closeLightbox);
}

if (lightbox) {
  lightbox.addEventListener("click", (event) => {
    if (event.target === lightbox) closeLightbox();
  });
}

window.addEventListener("beforeprint", () => {
  printAnswerStates = answers.map((answer) => answer.open);
  answers.forEach((answer) => {
    answer.open = true;
  });
});

window.addEventListener("afterprint", () => {
  answers.forEach((answer, index) => {
    answer.open = printAnswerStates[index];
  });
});
