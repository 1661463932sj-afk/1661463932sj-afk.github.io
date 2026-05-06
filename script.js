const navbar = document.querySelector(".navbar");
const navToggle = document.querySelector(".nav-toggle");
const navLinks = document.querySelectorAll(".nav-links a");
const modal = document.getElementById("project-modal");
const modalMedia = document.getElementById("modal-media");
const modalImage = document.getElementById("modal-image");
const modalOverlayTitle = document.getElementById("modal-overlay-title");
const modalType = document.getElementById("modal-type");
const modalTitle = document.getElementById("modal-title");
const modalBackground = document.getElementById("modal-background");
const modalGoal = document.getElementById("modal-goal");
const modalRole = document.getElementById("modal-role");
const modalTools = document.getElementById("modal-tools");
const modalPlatforms = document.getElementById("modal-platforms");
const modalDeliverables = document.getElementById("modal-deliverables");
const modalGallery = document.getElementById("modal-gallery");
const closeTargets = document.querySelectorAll("[data-close-modal]");
const skillsGrid = document.getElementById("skills-grid");
const projectsGrid = document.getElementById("projects-grid");
const platformGrid = document.getElementById("platform-grid");
const workflowTimeline = document.getElementById("workflow-timeline");
const adminEntry = document.getElementById("admin-entry");
const EMPTY_IMAGE = "data:image/gif;base64,R0lGODlhAQABAAAAACw=";

let portfolioData = window.PortfolioStore.load();
let revealObserver = null;

function escapeHtml(text) {
  return String(text ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function setupNavigation() {
  if (navToggle) {
    navToggle.addEventListener("click", () => {
      const isOpen = navbar.classList.toggle("is-open");
      navToggle.setAttribute("aria-expanded", String(isOpen));
    });
  }

  navLinks.forEach((link) => {
    link.addEventListener("click", () => {
      navbar.classList.remove("is-open");
      navToggle?.setAttribute("aria-expanded", "false");
    });
  });

  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener("click", (event) => {
      const targetId = anchor.getAttribute("href");
      if (!targetId || targetId === "#") {
        return;
      }

      const target = document.querySelector(targetId);
      if (!target) {
        return;
      }

      event.preventDefault();
      const targetPosition = target.getBoundingClientRect().top + window.scrollY - 110;
      window.scrollTo({
        top: targetPosition,
        behavior: "smooth"
      });
    });
  });
}

function renderHero(data) {
  document.getElementById("hero-role").textContent = data.personal.jobDirection;
  document.getElementById("hero-title").textContent = data.personal.heroTitle;
  document.getElementById("hero-subtitle").textContent = data.personal.heroSubtitle;
  document.getElementById("hero-description").textContent = data.personal.introduction;
  document.getElementById("contact-name").textContent = data.personal.name;
  document.getElementById("contact-role").textContent = data.personal.jobDirection;
  document.getElementById("contact-info").textContent = data.personal.contact;
  document.querySelector(".brand-text").textContent = `${data.personal.name}作品集`;
  document.title = `${data.personal.name}｜跨境电商视觉设计作品集`;

  document.getElementById("metric-projects").textContent = String(data.projects.length);
  document.getElementById("metric-skills").textContent = `${data.skills.length}`;
  document.getElementById("metric-platforms").textContent = String(data.platforms.length);
}

function renderSkills(data) {
  skillsGrid.innerHTML = data.skills.map((skill) => `
    <article class="info-card reveal">
      <h3>${escapeHtml(skill.title)}</h3>
      <p>${escapeHtml(skill.description)}</p>
    </article>
  `).join("");
}

function buildProjectCard(project) {
  const cover = window.PortfolioStore.resolveImage(project.cover);
  const summary = project.myWork || project.background;

  return `
    <article class="project-card reveal">
      <div class="project-image ${cover ? "" : "is-fallback"}">
        <img src="${escapeHtml(cover || EMPTY_IMAGE)}" alt="${escapeHtml(project.title)}" loading="lazy">
        <div class="project-image-overlay">
          <span>作品预览</span>
          <strong>${escapeHtml(project.title)}</strong>
        </div>
      </div>
      <div class="project-body">
        <span class="project-type">${escapeHtml(project.type)}</span>
        <h3>${escapeHtml(project.title)}</h3>
        <p class="project-summary">${escapeHtml(summary)}</p>
        <ul class="project-meta">
          <li><strong>设计目标：</strong>${escapeHtml(project.goal)}</li>
          <li><strong>使用工具：</strong>${escapeHtml(project.tools)}</li>
          <li><strong>适配平台：</strong>${escapeHtml(project.platforms)}</li>
          <li><strong>最终产出：</strong>${escapeHtml(project.deliverables)}</li>
        </ul>
        <button class="button button-secondary project-trigger" type="button" data-project-id="${escapeHtml(project.id)}">查看整套案例</button>
      </div>
    </article>
  `;
}

function renderProjects(data) {
  projectsGrid.innerHTML = data.projects.map(buildProjectCard).join("");

  document.querySelectorAll(".project-trigger").forEach((button) => {
    button.addEventListener("click", () => {
      openModal(button.dataset.projectId);
    });
  });

  setupImageFallbacks(projectsGrid.querySelectorAll("img"));
}

function renderPlatforms(data) {
  platformGrid.innerHTML = data.platforms.map((item) => `
    <article class="platform-card reveal">
      <h3>${escapeHtml(item.name)}</h3>
      <p>${escapeHtml(item.description)}</p>
    </article>
  `).join("");
}

function renderWorkflow(data) {
  workflowTimeline.innerHTML = data.workflow.map((step, index) => `
    <div class="workflow-step reveal">
      <span>${String(index + 1).padStart(2, "0")}</span>
      <p>${escapeHtml(step)}</p>
    </div>
  `).join("");
}

function setupImageFallbacks(images) {
  images.forEach((image) => {
    image.addEventListener("error", () => {
      image.parentElement?.classList.add("is-fallback");
    });

    image.addEventListener("load", () => {
      if (image.currentSrc || image.src) {
        image.parentElement?.classList.remove("is-fallback");
      }
    });
  });
}

function openModal(projectId) {
  const project = portfolioData.projects.find((item) => item.id === projectId);
  if (!project) {
    return;
  }

  const cover = window.PortfolioStore.resolveImage(project.cover);
  const galleryItems = project.details.filter((detail) => window.PortfolioStore.resolveImage(detail.asset));

  modalType.textContent = project.type;
  modalTitle.textContent = project.title;
  modalBackground.textContent = project.background;
  modalGoal.textContent = project.goal;
  modalRole.textContent = project.myWork;
  modalTools.textContent = project.tools;
  modalPlatforms.textContent = project.platforms;
  modalDeliverables.textContent = project.deliverables;
  modalOverlayTitle.textContent = project.title;
  modalImage.src = cover || EMPTY_IMAGE;
  modalImage.alt = project.title;
  modalMedia.classList.toggle("is-fallback", !cover);

  modalGallery.innerHTML = galleryItems.length
    ? galleryItems.map((detail) => `
        <figure class="modal-gallery-card">
          <div class="modal-gallery-image ${window.PortfolioStore.resolveImage(detail.asset) ? "" : "is-fallback"}">
            <img src="${escapeHtml(window.PortfolioStore.resolveImage(detail.asset))}" alt="${escapeHtml(detail.title)}" loading="lazy">
          </div>
          <figcaption>${escapeHtml(detail.title)}</figcaption>
        </figure>
      `).join("")
    : `<p class="modal-empty">当前案例还没有详情图片，你可以去后台继续补充。</p>`;

  setupImageFallbacks(modalGallery.querySelectorAll("img"));

  modal.classList.add("is-open");
  modal.setAttribute("aria-hidden", "false");
  document.body.classList.add("modal-open");
}

function closeModal() {
  modal.classList.remove("is-open");
  modal.setAttribute("aria-hidden", "true");
  document.body.classList.remove("modal-open");
}

function setupModal() {
  closeTargets.forEach((target) => {
    target.addEventListener("click", closeModal);
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && modal.classList.contains("is-open")) {
      closeModal();
    }
  });
}

function setupAdminEntry() {
  adminEntry.addEventListener("click", () => {
    window.location.href = "admin.html";
  });
}

function setupReveal() {
  const revealItems = document.querySelectorAll(".reveal");

  if (revealObserver) {
    revealObserver.disconnect();
  }

  if ("IntersectionObserver" in window) {
    revealObserver = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          revealObserver.unobserve(entry.target);
        }
      });
    }, {
      threshold: 0.18,
      rootMargin: "0px 0px -40px 0px"
    });

    revealItems.forEach((item) => revealObserver.observe(item));
  } else {
    revealItems.forEach((item) => item.classList.add("is-visible"));
  }
}

function renderPage() {
  portfolioData = window.PortfolioStore.load();
  renderHero(portfolioData);
  renderSkills(portfolioData);
  renderProjects(portfolioData);
  renderPlatforms(portfolioData);
  renderWorkflow(portfolioData);
  setupReveal();
}

window.addEventListener("storage", () => {
  renderPage();
});

setupNavigation();
setupModal();
setupAdminEntry();
renderPage();
