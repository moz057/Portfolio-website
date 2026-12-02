(() => {
  const home = new URL(document.body.dataset.home || "index.html", document.baseURI);
  const profile = typeof portfolioProfile === "undefined" ? {} : portfolioProfile;
  const projectEntries = typeof projects === "undefined" ? [] : projects;
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

  function profileHref(key) {
    const value = profile[key]?.trim();
    if (!value) return "";

    if (key === "email" && !value.startsWith("mailto:")) return "mailto:" + value;
    if (key === "phone") return "tel:" + value.replace(/[^+\d]/g, "");
    return value;
  }

  function projectHref(project) {
    return new URL(project.href, home).href;
  }

  function populateProfileLinks() {
    for (const link of document.querySelectorAll("[data-profile-link], [data-resume-link]")) {
      const key = link.dataset.profileLink || "resume";
      const href = profileHref(key);
      if (!href) continue;

      link.href = new URL(href, home).href;
      const label = link.querySelector("[data-profile-value]");
      if (label) label.textContent = profile[key].replace(/^mailto:/, "");
      link.hidden = false;
    }

    const contactNote = document.querySelector(".contact-note");
    if (contactNote && ["email", "phone", "github", "linkedin"].some(profileHref)) {
      contactNote.hidden = true;
    }
  }

  function populateProjectCards() {
    const list = document.querySelector("#project-list");
    const template = document.querySelector("#project-template");
    if (!list || !template) return;

    for (const [index, project] of projectEntries.entries()) {
      const card = template.content.cloneNode(true);
      const article = card.querySelector(".project");
      const link = card.querySelector(".project-link");
      const title = card.querySelector("h3");
      const summary = card.querySelector(".project-summary");
      const meta = card.querySelector(".project-meta");
      const year = card.querySelector(".project-year");
      const stack = card.querySelector(".project-stack");

      title.id = "project-title-" + project.slug;
      title.textContent = project.title;
      summary.textContent = project.description;
      link.href = projectHref(project);
      link.setAttribute("aria-labelledby", title.id);
      article.dataset.reveal = "";
      article.dataset.revealOrder = index;

      meta.textContent = project.role || "";
      meta.hidden = !project.role;
      if (project.year) {
        year.textContent = project.year;
        year.dateTime = String(project.year);
        year.hidden = false;
      }

      for (const technology of project.technologies || []) {
        const item = document.createElement("li");
        item.textContent = technology;
        stack.append(item);
      }
      stack.hidden = stack.children.length === 0;

      if (project.image) {
        const preview = card.querySelector(".project-preview");
        const media = card.querySelector(".project-media");
        const image = document.createElement("img");
        image.width = project.image.width || 960;
        image.height = project.image.height || 600;
        image.loading = "lazy";
        image.decoding = "async";
        image.alt = project.image.alt;
        image.addEventListener("error", () => {
          preview.hidden = true;
        }, { once: true });
        image.src = new URL(project.image.src, home).href;
        media.dataset.surface = project.image.surface || "";
        media.append(image);
        preview.hidden = false;
      }

      list.append(card);
    }
  }

  function setupScrollReveals() {
    if (!("IntersectionObserver" in window)) return;

    const elements = document.querySelectorAll("[data-reveal]");
    const outside = new WeakSet();
    const observer = new IntersectionObserver((entries) => {
      if (reducedMotion.matches) return;
      for (const { target, isIntersecting, intersectionRatio } of entries) {
        if (!isIntersecting || intersectionRatio === 0) {
          target.classList.remove("reveal-enter");
          outside.add(target);
        } else if (intersectionRatio >= .08 && outside.delete(target)) {
          target.classList.add("reveal-enter");
        }
      }
    }, { threshold: [0, .08] });

    for (const element of elements) {
      element.style.setProperty("--reveal-order", element.dataset.revealOrder || "0");
      element.style.setProperty("--reveal-delay", "calc(var(--reveal-stagger) * var(--reveal-order))");
    }

    function updateObservation() {
      observer.disconnect();
      for (const element of elements) {
        element.classList.remove("reveal-enter");
        outside.delete(element);
        if (!reducedMotion.matches) observer.observe(element);
      }
    }

    updateObservation();
    reducedMotion.addEventListener("change", updateObservation);
  }

  function normalizeSearch(value) {
    return value.normalize("NFD").replace(/\p{M}/gu, "").toLowerCase();
  }

  function getSearchEntries() {
    const pages = [
      { title: "Home", target: "", keywords: profile.name || "Ramson" },
      { title: "Projects", target: "#projects", keywords: "work portfolio case studies" },
      { title: "About", target: "#about", keywords: "bio developer interests" },
      { title: "Contact", target: "#contact", keywords: "get in touch email links" },
    ];

    const resume = profileHref("resume");
    if (resume) pages.push({ title: "Résumé", target: resume, keywords: "resume cv" });

    return [
      ...pages.map((page) => ({
        title: page.title,
        type: "Page",
        href: new URL(page.target, home).href,
        terms: normalizeSearch(page.title + " " + page.keywords),
      })),
      ...projectEntries.map((project) => ({
        title: project.title,
        type: "Project",
        href: projectHref(project),
        terms: normalizeSearch([
          project.title,
          project.description,
          project.role,
          ...(project.technologies || []),
          ...(project.sections || []).map((section) => section.text),
        ].join(" ")),
      })),
    ];
  }

  function setupSearch() {
    const dialog = document.querySelector("#site-search");
    const input = document.querySelector("#search-input");
    const results = document.querySelector("#search-results");
    const status = document.querySelector("[data-search-status]");
    const triggers = [...document.querySelectorAll("[data-search-open]")];
    if (typeof dialog?.showModal !== "function" || !input || !results || !status) return;

    const entries = getSearchEntries();
    let options = [];
    let activeIndex = -1;
    let returnFocus;
    let backdropPressed = false;

    function selectOption(index, scroll = false) {
      options[activeIndex]?.setAttribute("aria-selected", "false");
      activeIndex = index;
      const option = options[index];

      if (!option) {
        input.removeAttribute("aria-activedescendant");
        return;
      }

      option.setAttribute("aria-selected", "true");
      input.setAttribute("aria-activedescendant", option.id);
      if (scroll) option.scrollIntoView({ block: "nearest" });
    }

    function renderResults() {
      const query = normalizeSearch(input.value).trim().split(/\s+/).filter(Boolean);
      const matching = entries.filter((entry) => query.every((term) => entry.terms.includes(term)));
      options = matching.map((entry, index) => {
        const option = document.createElement("a");
        option.className = "search-option";
        option.id = "search-option-" + index;
        option.href = entry.href;
        option.tabIndex = -1;
        option.dataset.resultIndex = index;
        option.setAttribute("role", "option");
        option.setAttribute("aria-selected", "false");

        const title = document.createElement("span");
        title.className = "search-option-title";
        title.textContent = entry.title;
        const type = document.createElement("span");
        type.className = "search-option-type";
        type.textContent = entry.type;
        option.append(title, type);
        return option;
      });

      results.replaceChildren(...options);
      status.dataset.empty = String(options.length === 0);
      status.textContent = options.length
        ? options.length + (options.length === 1 ? " result" : " results")
        : "No results. Try a project name or topic.";
      results.scrollTop = 0;
      activeIndex = -1;
      selectOption(options.length ? 0 : -1);
    }

    function openSearch(trigger) {
      if (dialog.open) {
        input.focus();
        return;
      }

      const focused = document.activeElement;
      returnFocus = trigger || (focused === document.body ? triggers[0] : focused);
      input.value = "";
      renderResults();
      dialog.showModal();
      document.documentElement.classList.add("search-open");
      input.focus({ preventScroll: true });
    }

    const isApple = /Mac|iPhone|iPad|iPod/.test(navigator.platform);
    for (const trigger of triggers) {
      trigger.setAttribute("aria-keyshortcuts", "Control+K Meta+K");
      trigger.addEventListener("click", () => openSearch(trigger));
    }
    for (const shortcut of document.querySelectorAll("[data-search-shortcut]")) {
      shortcut.textContent = isApple ? "⌘ K" : "Ctrl K";
    }

    document.addEventListener("keydown", (event) => {
      if ((event.metaKey || event.ctrlKey) && !event.altKey && event.key.toLowerCase() === "k") {
        event.preventDefault();
        openSearch();
      }
    });

    dialog.querySelector("[data-search-close]")?.addEventListener("click", () => dialog.close());
    dialog.addEventListener("keydown", (event) => {
      if (event.key !== "Escape" || event.isComposing) return;

      event.preventDefault();
      dialog.close();
    });
    dialog.addEventListener("pointerdown", (event) => {
      backdropPressed = event.target === dialog;
    });
    dialog.addEventListener("click", (event) => {
      if (backdropPressed && event.target === dialog) dialog.close();
      backdropPressed = false;
    });
    dialog.addEventListener("close", () => {
      if (dialog.open) return;

      document.documentElement.classList.remove("search-open");
      if (returnFocus instanceof HTMLElement && returnFocus.isConnected) {
        returnFocus.focus({ preventScroll: true });
      }
      returnFocus = null;
    });

    input.addEventListener("input", renderResults);
    input.addEventListener("keydown", (event) => {
      if (event.isComposing || !options.length) return;

      if (event.key === "ArrowDown" || event.key === "ArrowUp") {
        event.preventDefault();
        const direction = event.key === "ArrowDown" ? 1 : -1;
        selectOption((activeIndex + direction + options.length) % options.length, true);
      } else if (event.key === "Enter") {
        event.preventDefault();
        options[activeIndex]?.click();
      }
    });

    results.addEventListener("pointerover", (event) => {
      const option = event.target.closest(".search-option");
      if (option && event.pointerType !== "touch") selectOption(Number(option.dataset.resultIndex));
    });
    results.addEventListener("click", (event) => {
      if (!event.target.closest(".search-option")) return;

      returnFocus = null;
      dialog.close();
    });
  }

  function setupStickyHeader() {
    const header = document.querySelector(".site-header");
    if (!header) return;

    function syncDivider() {
      header.classList.toggle("is-scrolled", window.scrollY > 12);
    }

    function syncHeight() {
      document.documentElement.style.setProperty("--nav-height", header.offsetHeight + "px");
    }

    syncDivider();
    syncHeight();
    window.addEventListener("scroll", syncDivider, { passive: true });
    if ("ResizeObserver" in window) new ResizeObserver(syncHeight).observe(header);
  }

  setupStickyHeader();
  populateProfileLinks();
  populateProjectCards();
  setupScrollReveals();
  setupSearch();
})();
