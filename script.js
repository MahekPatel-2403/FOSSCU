const sections = Array.from(document.querySelectorAll("[data-scroll-section]"));
const pathLinks = Array.from(document.querySelectorAll(".path-link"));
const navLinks = Array.from(document.querySelectorAll(".site-nav a"));
const siteHeader = document.querySelector(".site-header");
const internalLinks = Array.from(document.querySelectorAll('a[href^="#"]'));
const sectionToLinkMap = {
  "build-log": "build-log",
  "quest-log": "quest-log",
  backpack: "backpack",
  realm: "backpack",
  camp: "camp",
  "side-quests": "camp",
  rewards: "camp",
};

const setActiveLink = (id) => {
  const activeId = sectionToLinkMap[id] ?? id;

  pathLinks.forEach((link) => {
    const target = sectionToLinkMap[link.dataset.spy] ?? link.dataset.spy;
    link.classList.toggle("active", target === activeId);
  });

  navLinks.forEach((link) => {
    const target = link.getAttribute("href")?.replace("#", "");
    link.classList.toggle("active", target === activeId);
  });
};

const scrollToSection = (target, behavior = "smooth") => {
  if (!target) {
    return;
  }

  const headerHeight = siteHeader?.getBoundingClientRect().height ?? 0;
  const gap = 16;
  const targetTop = target.getBoundingClientRect().top + window.scrollY;
  const top = Math.max(targetTop - headerHeight - gap, 0);

  window.scrollTo({
    top,
    behavior,
  });
};

internalLinks.forEach((link) => {
  link.addEventListener("click", (event) => {
    const hash = link.getAttribute("href");

    if (!hash || hash === "#") {
      return;
    }

    const target = document.querySelector(hash);

    if (!target) {
      return;
    }

    event.preventDefault();
    history.pushState(null, "", hash);
    scrollToSection(target);

    if (target.id) {
      setActiveLink(target.id);
    }
  });
});

const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) {
        return;
      }

      entry.target.classList.add("in-view");
      setActiveLink(entry.target.id);
    });
  },
  {
    rootMargin: "-30% 0px -45% 0px",
    threshold: 0.2,
  }
);

sections.forEach((section) => {
  observer.observe(section);
});

if (sections.length) {
  sections[0].classList.add("in-view");
  setActiveLink(sections[0].id);
}

window.addEventListener("load", () => {
  if (!window.location.hash) {
    return;
  }

  const target = document.querySelector(window.location.hash);

  if (!target) {
    return;
  }

  requestAnimationFrame(() => {
    scrollToSection(target, "auto");
  });
});

window.addEventListener("hashchange", () => {
  if (!window.location.hash) {
    return;
  }

  const target = document.querySelector(window.location.hash);

  if (!target) {
    return;
  }

  scrollToSection(target, "smooth");
});

const tnrSections = Array.from(document.querySelectorAll(".tnr-watch"));
const tnrNavLinks = Array.from(document.querySelectorAll(".tnr-nav a"));
const tnrHeader = document.querySelector(".tnr-header");
const tnrInternalLinks = Array.from(document.querySelectorAll('.tnr-header a[href^="#"], .tnr-page a[href^="#"]'));
const tnrBackToTop = document.querySelector(".tnr-back-to-top");

const tnrSetActiveNav = (id) => {
  tnrNavLinks.forEach((link) => {
    const linkId = link.getAttribute("href")?.replace("#", "");
    link.classList.toggle("active", linkId === id);
  });
};

const tnrScrollToTarget = (target, behavior = "smooth") => {
  if (!target) {
    return;
  }

  const headerHeight = tnrHeader?.getBoundingClientRect().height ?? 0;
  const targetTop = target.getBoundingClientRect().top + window.scrollY;

  window.scrollTo({
    top: Math.max(targetTop - headerHeight - 18, 0),
    behavior,
  });
};

tnrInternalLinks.forEach((link) => {
  link.addEventListener("click", (event) => {
    const hash = link.getAttribute("href");

    if (!hash || hash === "#") {
      return;
    }

    const target = document.querySelector(hash);

    if (!target) {
      return;
    }

    event.preventDefault();
    history.pushState(null, "", hash);
    tnrScrollToTarget(target);

    if (target.id) {
      tnrSetActiveNav(target.id);
    }
  });
});

const tnrObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) {
        return;
      }

      entry.target.classList.add("in-view");

      if (entry.target.id) {
        tnrSetActiveNav(entry.target.id);
      }
    });
  },
  {
    rootMargin: "-30% 0px -45% 0px",
    threshold: 0.18,
  }
);

tnrSections.forEach((section) => {
  tnrObserver.observe(section);
});

if (tnrSections.length) {
  tnrSections[0].classList.add("in-view");
}

tnrBackToTop?.addEventListener("click", () => {
  tnrScrollToTarget(document.querySelector("#top"));
  history.pushState(null, "", "#top");
});
