{
  const study = document.querySelector("[data-case-study]");
  const projectIndex = projects.findIndex(({ slug }) => slug === study.dataset.caseStudy);
  const project = projects[projectIndex];
  const home = new URL(document.body.dataset.home, document.baseURI);
  const arrowPath = "M5 12h14m-6-6 6 6-6 6";

  function addArrow(anchor) {
    const namespace = "http://www.w3.org/2000/svg";
    const arrow = document.createElementNS(namespace, "svg");
    arrow.setAttribute("viewBox", "0 0 24 24");
    arrow.setAttribute("class", "icon");
    arrow.setAttribute("aria-hidden", "true");
    const path = document.createElementNS(namespace, "path");
    path.setAttribute("d", arrowPath);
    arrow.append(path);
    anchor.append(arrow);
  }

  study.querySelector("[data-case-title]").textContent = project.title;
  study.querySelector(".case-summary").textContent = project.description;

  const role = study.querySelector("[data-case-role]");
  if (project.role) {
    role.querySelector("dd").textContent = project.role;
    role.hidden = false;
  }

  const technologies = study.querySelector("[data-case-technologies]");
  if (project.technologies?.length) {
    technologies.querySelector("dd").textContent = project.technologies.join(" / ");
    technologies.hidden = false;
  }

  const links = study.querySelector(".case-links");
  for (const { label, url } of project.links ?? []) {
    const anchor = document.createElement("a");
    anchor.href = new URL(url, home);
    anchor.className = links.childElementCount ? "button button-secondary" : "button";
    anchor.textContent = label;
    addArrow(anchor);
    links.append(anchor);
  }
  links.hidden = links.childElementCount === 0;

  if (project.image) {
    const figure = study.querySelector(".case-image");
    const screenshot = document.createElement("img");
    screenshot.alt = project.image.alt;
    screenshot.width = project.image.width;
    screenshot.height = project.image.height;
    screenshot.decoding = "async";
    screenshot.addEventListener("error", () => {
      figure.hidden = true;
    }, { once: true });
    screenshot.src = new URL(project.image.src, home);
    figure.append(screenshot);
    figure.hidden = false;
  }

  const sections = study.querySelector(".case-body");
  for (const { title, text } of project.sections) {
    const section = document.createElement("section");
    section.className = "case-section";
    section.dataset.reveal = "";
    const heading = document.createElement("h2");
    heading.textContent = title;
    const paragraph = document.createElement("p");
    paragraph.textContent = text;
    section.append(heading, paragraph);
    sections.append(section);
  }

  const nextProject = projects[(projectIndex + 1) % projects.length];
  if (nextProject !== project) {
    const next = study.querySelector(".case-next");
    next.href = new URL(nextProject.href, home);
    next.querySelector(".case-next-title").textContent = nextProject.title;
    addArrow(next);
    next.hidden = false;
  }
}
