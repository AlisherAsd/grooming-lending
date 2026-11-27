const links = [...document.querySelectorAll(".nav-link")];
const sections = links.map((link) => document.querySelector(link.hash));

function highlight() {
  let active = sections[0];

  for (const section of sections) {
    if (section.offsetTop <= window.scrollY + 120) active = section;
  }

  // Докрутили до низа — подсвечиваем последний пункт.
  if (window.innerHeight + window.scrollY >= document.body.scrollHeight) {
    active = sections.at(-1);
  }

  links.forEach((link) => {
    link.classList.toggle("active", link.hash === `#${active.id}`);
  });
}

addEventListener("scroll", highlight);
highlight();

const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;

      entry.target.classList.add("is-visible");
      revealObserver.unobserve(entry.target);
    });
  },
  { threshold: 0.12, rootMargin: "0px 0px -60px 0px" },
);

document.querySelectorAll("section").forEach((section) => {
  revealObserver.observe(section);
});
