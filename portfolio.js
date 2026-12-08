(() => {
  const home = new URL(document.body.dataset.home || "index.html", document.baseURI);
  const profile = typeof portfolioProfile === "undefined" ? {} : portfolioProfile;
  const projectEntries = typeof projects === "undefined" ? [] : projects;
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
  const profileIcons = {
    email: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="m4 7 8 6 8-6"/>',
    github: '<path fill="currentColor" stroke="none" d="M12 .75a11.25 11.25 0 0 0-3.56 21.92c.56.1.77-.24.77-.54v-2.06c-3.13.68-3.79-1.33-3.79-1.33-.51-1.3-1.25-1.65-1.25-1.65-1.02-.7.08-.68.08-.68 1.13.08 1.72 1.16 1.72 1.16 1 .1.01 2.07 3.38 1.46.1-.73.39-1.23.71-1.51-2.49-.29-5.12-1.25-5.12-5.56 0-1.23.44-2.24 1.16-3.03-.12-.29-.5-1.44.11-3 0 0 .95-.31 3.1 1.16a10.8 10.8 0 0 1 5.64 0c2.15-1.47 3.1-1.16 3.1-1.16.61 1.56.23 2.71.11 3 .72.79 1.16 1.8 1.16 3.03 0 4.33-2.63 5.27-5.13 5.55.4.35.76 1.03.76 2.08v3.08c0 .3.2.65.77.54A11.25 11.25 0 0 0 12 .75Z"/>',
    linkedin: '<rect x="3" y="3" width="18" height="18" rx="2"/><path d="M8 10.5v6.5m0-10v.1m4.5 9.9v-6.5m0 3a2.25 2.25 0 0 1 4.5 0V17"/>',
    phone: '<path d="M8 3H5a2 2 0 0 0-2 2c0 8.84 7.16 16 16 16a2 2 0 0 0 2-2v-3l-5-2-1.5 2a13 13 0 0 1-6.5-6.5L10 8 8 3Z"/>',
  };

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

  function populateSiteFooter() {
    const footer = document.querySelector("[data-site-footer]");
    if (!footer) return;

    footer.innerHTML = `
      <div class="frame">
        <div class="footer-top">
          <div class="footer-identity">
            <a class="wordmark" data-footer-target="" aria-label="Ramson home">Ramson<span>.</span></a>
            <p>Software developer</p>
          </div>
          <nav class="footer-links" aria-label="Footer navigation">
            <a class="text-link" data-footer-target="projects/index.html">Projects</a>
            <a class="text-link" data-footer-target="about.html">About</a>
            <a class="text-link" data-footer-target="contact.html">Contact</a>
          </nav>
          <div class="footer-links footer-socials">
            <a class="text-link" data-profile-link="github" hidden><span data-profile-icon aria-hidden="true"></span>GitHub</a>
            <a class="text-link" data-profile-link="linkedin" hidden><span data-profile-icon aria-hidden="true"></span>LinkedIn</a>
            <a class="text-link" data-profile-link="email" hidden><span data-profile-icon aria-hidden="true"></span>Email</a>
          </div>
        </div>
        <div class="footer-bottom">
          <p>© ${new Date().getFullYear()} Ramson</p>
          <p>Built with HTML, CSS, and JavaScript.</p>
        </div>
      </div>
    `;

    for (const link of footer.querySelectorAll("[data-footer-target]")) {
      link.href = new URL(link.dataset.footerTarget, home);
    }
    footer.hidden = false;
  }

  function populateProfileLinks() {
    for (const link of document.querySelectorAll("[data-profile-link], [data-resume-link]")) {
      const key = link.dataset.profileLink || "resume";
      const href = profileHref(key);
      if (!href) continue;

      link.href = new URL(href, home).href;
      const label = link.querySelector("[data-profile-value]");
      if (label) label.textContent = profile[key].replace(/^(mailto:|https?:\/\/)/, "");
      const icon = link.querySelector("[data-profile-icon]");
      if (icon && profileIcons[key]) {
        icon.innerHTML = `<svg class="icon" viewBox="0 0 24 24" aria-hidden="true">${profileIcons[key]}</svg>`;
      }
      link.hidden = false;
    }
  }

  function setupContactForm() {
    const form = document.querySelector("#contact-form");
    const recipient = profileHref("email");
    if (!form || !recipient) return;

    const feedback = form.querySelector("[data-contact-feedback]");
    const draft = form.querySelector("[data-contact-draft]");
    form.addEventListener("submit", (event) => {
      event.preventDefault();

      const fields = new FormData(form);
      const name = fields.get("name").trim();
      const email = fields.get("email").trim();
      const message = fields.get("message").trim();
      const subject = encodeURIComponent("Portfolio message from " + name);
      const body = encodeURIComponent(message + "\r\n\r\n" + name + "\r\n" + email);

      draft.href = recipient + "?subject=" + subject + "&body=" + body;
      feedback.hidden = false;
      draft.click();
    });
    form.hidden = false;
  }

  function populateProjects() {
    const list = document.querySelector("#project-list");
    const template = document.querySelector("#project-template");
    if (!list || !template) return;

    const featured = list.querySelector("[data-featured-project]");
    for (const [index, project] of projectEntries.entries()) {
      const destination = index === 0 && featured ? featured : list;
      const card = template.content.cloneNode(true);
      const article = card.querySelector("article");
      const link = card.querySelector("[data-project-case-link]");
      const title = card.querySelector("h2, h3");
      const summary = card.querySelector(".project-summary");
      const meta = card.querySelector(".project-meta");
      const year = card.querySelector(".project-year");
      const stack = card.querySelector(".project-stack");

      title.id = "project-title-" + project.slug;
      title.textContent = project.title;
      summary.textContent = project.description;
      link.href = projectHref(project);
      article.dataset.reveal = featured && destination === list ? "on-entry" : "";

      const overview = card.querySelector(".project-overview");
      if (overview) {
        article.setAttribute("aria-labelledby", title.id);
        link.setAttribute("aria-label", "Case study for " + project.title);
        overview.textContent = project.overview || "";
        overview.hidden = !project.overview;

        const links = link.parentElement;
        for (const { label, url } of project.links ?? []) {
          const external = document.createElement("a");
          external.className = "text-link";
          external.href = new URL(url, home);
          external.textContent = label;
          external.setAttribute("aria-label", label + " for " + project.title);
          links.append(external);
        }
      } else {
        link.setAttribute("aria-labelledby", title.id);
        article.dataset.revealOrder = index;
      }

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

      destination.append(card);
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
        if (reducedMotion.matches) continue;
        if (element.dataset.reveal === "on-entry") outside.add(element);
        observer.observe(element);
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
      { title: "Projects", target: "projects/index.html", keywords: "work portfolio case studies" },
      { title: "About", target: "about.html", keywords: "bio developer Bohol student computer science web development" },
      { title: "Contact", target: "contact.html", keywords: "get in touch email links" },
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

  function setupHeroModel() {
    const model = document.querySelector(".hero-model");
    if (!model) return;

    const startingOrbit = model.getAttribute("camera-orbit");
    const [startingTheta, ...orbitHeightAndRadius] = startingOrbit.split(" ");
    const restingAngle = Number.parseFloat(startingTheta);
    const orbitHeight = orbitHeightAndRadius.join(" ");
    const swingLimit = 42;
    const restingPhase = Math.asin(restingAngle / swingLimit);
    const fullCycle = 2 * Math.PI;
    const swingPeriod = 14000;
    const heldPointers = new Set();
    let idlePhase = restingPhase;
    let idleFrame = 0;
    let previousIdleTime = null;
    let entranceFrame = 0;
    let resetTimer = 0;
    let interaction = 0;
    let returning = false;

    function setAngle(angle) {
      model.cameraOrbit = `${angle}deg ${orbitHeight}`;
      model.jumpCameraToGoal();
    }

    function stopRotation() {
      cancelAnimationFrame(idleFrame);
      idleFrame = 0;
      previousIdleTime = null;
    }

    function swing(now) {
      if (previousIdleTime !== null) idlePhase -= Math.min(now - previousIdleTime, 50) * fullCycle / swingPeriod;
      previousIdleTime = now;
      setAngle(swingLimit * Math.sin(idlePhase));
      idleFrame = requestAnimationFrame(swing);
    }

    function syncRotation() {
      const canRotate = model.modelIsVisible && !document.hidden && !reducedMotion.matches &&
        !model.hasAttribute("data-entrance") && !heldPointers.size && !resetTimer && !returning;
      if (!canRotate) stopRotation();
      else if (!idleFrame) idleFrame = requestAnimationFrame(swing);
    }

    function finishEntrance() {
      cancelAnimationFrame(entranceFrame);
      entranceFrame = 0;
      model.removeAttribute("data-entrance");
      model.style.removeProperty("scale");
    }

    function startEntrance() {
      if (model.dataset.entrance !== "waiting" || !model.loaded || !model.modelIsVisible || document.hidden || reducedMotion.matches) return;

      const style = getComputedStyle(model);
      const startingScale = Number.parseFloat(style.scale) || Number.parseFloat(style.getPropertyValue("--hero-model-start-scale"));
      const duration = 950;
      let startedAt;
      model.style.scale = startingScale;
      model.dataset.entrance = "spinning";

      function spin(now) {
        startedAt ??= now;
        const progress = Math.min((now - startedAt) / duration, 1);
        if (progress === 1) {
          setAngle(restingAngle);
          finishEntrance();
          syncRotation();
          return;
        }

        const remaining = 1 - progress;
        model.style.scale = 1 - (1 - startingScale) * remaining ** 3;
        setAngle(swingLimit * Math.sin(restingPhase - fullCycle * (1 - remaining ** 2)));
        entranceFrame = requestAnimationFrame(spin);
      }
      entranceFrame = requestAnimationFrame(spin);
    }

    function pauseRotation() {
      finishEntrance();
      interaction++;
      clearTimeout(resetTimer);
      resetTimer = 0;
      returning = false;
      stopRotation();
    }

    function resumeAfterReset() {
      resetTimer = 0;
      returning = false;
      idlePhase = restingPhase;
      syncRotation();
    }

    function scheduleReset() {
      if (heldPointers.size || !model.loaded) return;

      const request = interaction;
      resetTimer = setTimeout(async () => {
        resetTimer = 0;
        returning = true;
        model.cameraOrbit = model.getCameraOrbit().toString();
        await model.updateComplete;
        if (request !== interaction) return;
        model.cameraOrbit = startingOrbit;
        if (reducedMotion.matches) {
          await model.updateComplete;
          if (request !== interaction) return;
          model.jumpCameraToGoal();
          resumeAfterReset();
          return;
        }

        resetTimer = setTimeout(resumeAfterReset, 500);
      }, 2000);
    }

    model.addEventListener("pointerdown", (event) => {
      if (!model.loaded) {
        finishEntrance();
        return;
      }
      heldPointers.add(event.pointerId);
      pauseRotation();
    });
    function releasePointer(event) {
      if (heldPointers.delete(event.pointerId)) scheduleReset();
    }
    window.addEventListener("pointerup", releasePointer);
    window.addEventListener("pointercancel", releasePointer);
    model.addEventListener("keydown", (event) => {
      if (!model.loaded || !event.key.startsWith("Arrow")) return;
      pauseRotation();
      scheduleReset();
    });
    function modelReady() {
      startEntrance();
      syncRotation();
    }

    function updateMotionPreference() {
      if (reducedMotion.matches) {
        if (entranceFrame) setAngle(restingAngle);
        finishEntrance();
      }
      syncRotation();
    }

    model.addEventListener("load", modelReady);
    model.addEventListener("model-visibility", modelReady);
    model.addEventListener("error", () => {
      finishEntrance();
      stopRotation();
    });
    document.addEventListener("visibilitychange", modelReady);
    customElements.whenDefined("model-viewer").then(async () => {
      await model.updateComplete;
      modelReady();
    });
    reducedMotion.addEventListener("change", updateMotionPreference);
    updateMotionPreference();
  }

  setupHeroModel();
  setupStickyHeader();
  populateSiteFooter();
  populateProfileLinks();
  setupContactForm();
  populateProjects();
  setupScrollReveals();
  setupSearch();
})();
