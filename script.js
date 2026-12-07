/* =========================================================
   Divyesh Chavda — portfolio scripts
   Content data (skills, projects, education) is kept exactly as
   in the original site; only presentation logic is new.
   ========================================================= */

const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
const isSmallScreen = () => window.innerWidth < 700;

/* =========================================
   1. HERO TYPING TEXT
========================================= */
const typingWords = [
  "Artificial Intelligence",
  "Machine Learning",
  "Data Science",
  "Data Analysis",
  "Python Development",
];
const typingElement = document.getElementById("typingText");
let wordIndex = 0;
let charIndex = 0;
let isDeleting = false;

function typeEffect() {
  if (!typingElement) return;
  const word = typingWords[wordIndex];
  charIndex += isDeleting ? -1 : 1;
  typingElement.textContent = word.substring(0, charIndex);

  let delay = isDeleting ? 40 : 80;
  if (!isDeleting && charIndex === word.length) {
    isDeleting = true;
    delay = 1500;
  } else if (isDeleting && charIndex === 0) {
    isDeleting = false;
    wordIndex = (wordIndex + 1) % typingWords.length;
    delay = 350;
  }
  setTimeout(typeEffect, delay);
}
if (typingElement && !prefersReducedMotion.matches) typeEffect();

/* =========================================
   2. DARK / LIGHT THEME
========================================= */
const themeToggle = document.getElementById("themeToggle");
const themeIcon = themeToggle?.querySelector("i");

function updateThemeIcon() {
  if (!themeIcon) return;
  const isLight = document.body.classList.contains("light-theme");
  themeIcon.className = isLight ? "fa-solid fa-moon" : "fa-solid fa-sun";
  themeToggle.setAttribute(
    "aria-label",
    isLight ? "Switch to dark mode" : "Switch to light mode",
  );
}
function applyTheme(theme) {
  document.body.classList.toggle("light-theme", theme === "light");
  updateThemeIcon();
}

let savedTheme = null;
try {
  savedTheme = localStorage.getItem("portfolio-theme");
} catch (error) {
  /* storage unavailable: use default theme */
}
applyTheme(savedTheme === "light" ? "light" : "dark");

themeToggle?.addEventListener("click", () => {
  const next = document.body.classList.contains("light-theme") ? "dark" : "light";
  applyTheme(next);
  try {
    localStorage.setItem("portfolio-theme", next);
  } catch (error) {
    /* theme still works until refresh */
  }
});

/* =========================================
   3. NAVIGATION: header state, mobile menu, active indicator
========================================= */
const header = document.getElementById("header");
const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");
const menuIcon = menuToggle?.querySelector("i");
const navItems = Array.from(document.querySelectorAll(".nav-link"));
const navIndicator = document.getElementById("navIndicator");

function closeMenu() {
  navLinks?.classList.remove("open");
  menuToggle?.setAttribute("aria-expanded", "false");
  if (menuIcon) menuIcon.className = "fa-solid fa-bars";
}
menuToggle?.addEventListener("click", () => {
  const open = navLinks.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(open));
  if (menuIcon) menuIcon.className = open ? "fa-solid fa-xmark" : "fa-solid fa-bars";
});
navLinks?.querySelectorAll("a").forEach((a) => a.addEventListener("click", closeMenu));
document.addEventListener("click", (e) => {
  if (navLinks?.classList.contains("open") && !e.target.closest(".navbar")) closeMenu();
});
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") closeMenu();
});

window.addEventListener(
  "scroll",
  () => header?.classList.toggle("scrolled", window.scrollY > 24),
  { passive: true },
);

function moveIndicator() {
  if (!navIndicator) return;
  const active = navItems.find((l) => l.classList.contains("active"));
  if (!active || getComputedStyle(navIndicator).display === "none") return;
  navIndicator.style.setProperty("--ind-x", `${active.offsetLeft}px`);
  navIndicator.style.setProperty("--ind-w", `${active.offsetWidth}px`);
  navIndicator.classList.add("ready");
}

function setActive(id) {
  navItems.forEach((link) => {
    const on = link.getAttribute("href") === `#${id}`;
    link.classList.toggle("active", on);
    if (on) link.setAttribute("aria-current", "page");
    else link.removeAttribute("aria-current");
  });
  moveIndicator();
}

const sections = document.querySelectorAll("main section[id]");
if ("IntersectionObserver" in window) {
  const sectionObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) setActive(entry.target.id);
      });
    },
    { rootMargin: "-30% 0px -55% 0px" },
  );
  sections.forEach((s) => sectionObserver.observe(s));
}
window.addEventListener("resize", moveIndicator);
if (document.fonts?.ready) document.fonts.ready.then(moveIndicator);
moveIndicator();

/* footer year */
const yearEl = document.getElementById("currentYear");
if (yearEl) yearEl.textContent = new Date().getFullYear();

/* =========================================
   4. SKILLS
========================================= */
const skillGroups = [
  {
    id: "programming",
    title: "Programming Languages",
    icon: "fa-solid fa-code",
    description:
      "Programming and problem-solving languages I use to build solutions.",
    skills: [
      { name: "Python", icon: "devicon-python-plain colored" },
      { name: "OOP", icon: "fa-solid fa-cube" },
      { name: "HTML", icon: "devicon-html5-plain colored" },
      { name: "CSS", icon: "devicon-css3-plain colored" },
      ],
  },

  {
    id: "databases",
    title: "Databases",
    icon: "fa-solid fa-database",
    description: "Storing, managing and querying data for applications.",
    skills: [
      { name: "SQL", icon: "fa-solid fa-database" },
      { name: "MySQL", icon: "devicon-mysql-plain colored" },
    ],
  },

  {
    id: "analysis",
    title: "Data Analysis & Processing",
    icon: "fa-solid fa-chart-column",
    description: "Data cleaning, manipulation and exploratory data analysis.",
    skills: [
      { name: "Pandas", icon: "devicon-pandas-plain colored" },
      { name: "NumPy", icon: "devicon-numpy-plain colored" },
      { name: "EDA", icon: "fa-solid fa-magnifying-glass-chart" },
      { name: "Data Cleaning", icon: "fa-solid fa-broom" },
      { name: "Feature Engineering", icon: "fa-solid fa-gears" },
    ],
  },

  {
    id: "machine-learning",
    title: "Machine Learning",
    icon: "fa-solid fa-brain",
    description: "Building and evaluating machine learning models.",
    skills: [
      { name: "Scikit-learn", icon: "devicon-scikitlearn-plain colored" },
      { name: "Regression", icon: "fa-solid fa-chart-line" },
      { name: "Classification", icon: "fa-solid fa-diagram-project" },
      { name: "Clustering", icon: "fa-solid fa-circle-nodes" },
      { name: "Model Evaluation", icon: "fa-solid fa-square-poll-vertical" },
    ],
  },

  {
    id: "visualization",
    title: "Data Visualization",
    icon: "fa-solid fa-chart-simple",
    description: "Creating visual insights from data to communicate results.",
    skills: [
      { name: "Matplotlib", icon: "devicon-matplotlib-plain colored" },
      { name: "Seaborn", icon: "fa-solid fa-chart-area" },
    ],
  },

  {
    id: "frameworks",
    title: "Frameworks",
    icon: "fa-solid fa-cubes",
    description: "Tools for building interactive applications and ML projects.",
    skills: [
      { name: "Flask", icon: "devicon-flask-original" },
      { name: "Streamlit", icon: "devicon-streamlit-plain colored" },
    ],
  },

  {
    id: "tools",
    title: "Tools & Platforms",
    icon: "fa-solid fa-screwdriver-wrench",
    description: "Development, version control and collaboration tools I use.",
    skills: [
      { name: "Git", icon: "devicon-git-plain colored" },
      { name: "GitHub", icon: "devicon-github-original" },
      { name: "Jupyter Notebook", icon: "devicon-jupyter-plain colored" },
      { name: "VS Code", icon: "devicon-vscode-plain colored" },
    ],
  },
];

const skillsContainer = document.getElementById("skillsContainer");

function renderSkillGroups() {
  if (!skillsContainer) return;
  skillsContainer.replaceChildren();

  skillGroups.forEach((group) => {
    const card = document.createElement("article");
    card.className = `skill-group-card glass reveal skill-group-${group.id}`;

    const heading = document.createElement("div");
    heading.className = "skill-group-heading";

    const categoryIcon = document.createElement("i");
    categoryIcon.className = group.icon;
    categoryIcon.setAttribute("aria-hidden", "true");

    const headingText = document.createElement("div");
    const title = document.createElement("h3");
    title.textContent = group.title;
    const description = document.createElement("p");
    description.textContent = group.description;
    headingText.append(title, description);
    heading.append(categoryIcon, headingText);

    const divider = document.createElement("div");
    divider.className = "skill-group-divider";

    const items = document.createElement("div");
    items.className = "skill-items";
    group.skills.forEach((skill) => {
      const item = document.createElement("div");
      item.className = "skill-item";
      const icon = document.createElement("i");
      icon.className = skill.icon;
      icon.setAttribute("aria-hidden", "true");
      const label = document.createElement("span");
      label.textContent = skill.name;
      item.append(icon, label);
      items.appendChild(item);
    });

    card.append(heading, divider, items);
    skillsContainer.appendChild(card);
  });
}
renderSkillGroups();

/* =========================================
   5. PROJECTS
========================================= */
const myProjects = [
  {
    title: "Car Price Predictor",
    image: "images/car-price-predictor.webp",
    // icon: "fa-solid fa-car",
    description:
      "Predicts used-car resale prices using machine learning based on vehicle features such as brand, age, mileage, fuel type, and ownership history.",

    details:
      "Performed exploratory data analysis, cleaned the dataset, extracted car brands, engineered car-age features, and applied preprocessing techniques including missing-value imputation, One-Hot Encoding, feature scaling, and target log transformation. Trained and compared multiple regression models, selecting CatBoost Regressor with an R² score of 0.8078. Integrated the trained model and preprocessing pipeline into a Flask web application for real-time price predictions.",
    
      
features: [
    "Used-car resale price prediction",
    "Vehicle brand and car-age feature engineering",
    "Missing-value imputation and One-Hot Encoding",
    "Multiple regression model comparison",
    "CatBoost Regressor with R² score of 0.8078",
    "Real-time predictions through Flask"
],

    technologies: [
      "Python",
      "Pandas",
      "NumPy",
      "Machine Learning",
      "Scikit-learn",
      "CatBoost",
      "Flask",
    ],

    github: "https://github.com/DivyeshChavda77/Car_Price_Predictor",

    demo: "https://car-price-predictor-u6r8.onrender.com/",
  },

  {
    title: "Student Performance Indicator",
    image: "images/student-performance.webp",
    // icon: "fa-solid fa-graduation-cap",
    description:
      "A machine learning web application that predicts students' Mathematics scores using demographic and academic performance data.",

    details:
      "Developed an end-to-end regression pipeline to predict Mathematics scores using features such as reading and writing scores, gender, parental education, lunch type, and test preparation status. Implemented data preprocessing and feature engineering, then compared multiple regression algorithms to evaluate predictive performance. Integrated the trained model and preprocessing pipeline into a Flask web application that generates predictions from user inputs.",

      
features: [
    "Mathematics score prediction",
    "Reading and writing score inputs",
    "Student demographic and academic features",
    "Data preprocessing and feature engineering",
    "Regression model evaluation",
    "Flask-based prediction interface"
],

    technologies: [
      "Python",
      "Pandas",
      "NumPy",
      "Machine Learning",
      "Scikit-learn",
      "Regression",
      "Flask",
    ],

    github: "https://github.com/DivyeshChavda77/Student_Performance_Indicator",

    demo: "https://student-performance-indicator-kdtq.onrender.com/",
  },

  {
    title: "Factory-to-Customer Shipping Route Efficiency Analysis",
    image: "images/shipping-route-analysis.webp",
    // icon: "fa-solid fa-route",
    description:
      "A business analytics project that evaluates shipping performance, route efficiency, sales, and profitability using an interactive dashboard.",

    details:
      "Analyzed 10,194 records from the Nassau Candy Distributor dataset. Performed data ingestion, data transformation, exploratory data analysis, and feature engineering to calculate shipping duration and profit margin. Compared shipping modes, regions, cities, and products to identify performance patterns and potential logistics bottlenecks. Built an interactive Streamlit dashboard featuring business KPIs, filters, route comparisons, charts, summary tables, and filtered CSV downloads.",

      
features: [
    "Analysis of 10,194 shipping records",
    "Shipping duration and profit margin analysis",
    "Shipping mode and regional comparisons",
    "Logistics performance KPIs",
    "Interactive Streamlit dashboard",
    "Dynamic filters and Plotly visualizations",
    "Filtered CSV data export"
],

    technologies: [
      "Python",
      "Pandas",
      "NumPy",
      "Matplotlib",
      "Seaborn",
      "Plotly",
      "Streamlit",
    ],

    github:
      "https://github.com/DivyeshChavda77/Factory-to-Customer-Shipping-Route-Efficiency-Analysis",
    demo: "https://factory-to-customer-shipping-route-efficiency-analysis-baczndh.streamlit.app/",
  },

  {
    title: "Customer Retention Analysis",
    image: "images/customer-retention.webp",
    // icon: "fa-solid fa-user-check",
    description:
      "A customer analytics project that examines historical churn, customer engagement, product utilization, and retention opportunities.",

    details:
      "Analyzed 10,000 banking customer records to understand historical churn patterns across customer demographics, engagement levels, product usage, and financial attributes. Developed retention KPIs, including an engagement retention ratio, product depth index, high-balance disengagement rate, credit-card stickiness score, and relationship strength index. Created a rule-based retention risk scoring framework to categorize customers by risk and prioritize high-value disengaged customers. Built an interactive Streamlit dashboard with filters, visualizations, customer-level insights, and CSV export functionality.",

      
features: [
    "Analysis of 10,000 banking customer records",
    "Historical churn pattern analysis",
    "Customer engagement and product usage analysis",
    "Custom retention KPI calculations",
    "Rule-based retention risk scoring",
    "High-value disengaged customer identification",
    "Interactive Streamlit dashboard",
    "Customer filters and CSV export"
],

    technologies: [
      "Python",
      "Pandas",
      "NumPy",
      "Plotly",
      "Streamlit",
      "Data Analysis",
      "Business Analytics",
    ],

    github: "https://github.com/DivyeshChavda77/customer-retention-analysis",
    demo: "https://customer-retention-analysis-rv35pimwywteugvvlje9yg.streamlit.app/",
  },
];

const projectsGrid = document.getElementById("projectsGrid");

function isValidExternalUrl(value) {
  if (typeof value !== "string" || !value.trim()) return false;
  try {
    const url = new URL(value);
    return url.protocol === "https:" && url.hostname.includes(".");
  } catch {
    return false;
  }
}

function makeLink(href, html) {
  const a = document.createElement("a");
  a.href = href;
  a.target = "_blank";
  a.rel = "noopener noreferrer";
  a.innerHTML = html;
  return a;
}

function renderProjects() {
  if (!projectsGrid) return;
  projectsGrid.replaceChildren();

  myProjects.forEach((project, index) => {
    const card = document.createElement("article");
    card.className = "project-card glass reveal";

    /* image */
    const media = document.createElement("div");
    media.className = "project-media";
    const img = document.createElement("img");
    img.className = "project-thumbnail";
    img.src = project.image;
    img.alt = `${project.title} project preview`;
    img.width = 1672;
    img.height = 941;
    img.loading = "lazy";
    img.decoding = "async";
    img.onerror = () => {
      media.style.display = "none";
    };
    media.appendChild(img);

    /* body */
    const body = document.createElement("div");
    body.className = "project-body";

    const title = document.createElement("h3");
    title.textContent = project.title;

    const description = document.createElement("p");
    description.textContent = project.description;

    const tags = document.createElement("div");
    tags.className = "project-tags";
    project.technologies.forEach((tech) => {
      const tag = document.createElement("span");
      tag.textContent = tech;
      tags.appendChild(tag);
    });

    const actions = document.createElement("div");
    actions.className = "project-actions";

    const details = document.createElement("button");
    details.type = "button";
    details.innerHTML = 'View Project <i class="fa-solid fa-arrow-right" aria-hidden="true"></i>';
    details.setAttribute("aria-label", `View ${project.title} details`);
    details.addEventListener("click", () => openProjectModal(index, details));
    actions.appendChild(details);

    if (isValidExternalUrl(project.github))
      actions.appendChild(makeLink(project.github, '<i class="fa-brands fa-github" aria-hidden="true"></i> GitHub'));
    if (isValidExternalUrl(project.demo))
      actions.appendChild(makeLink(project.demo, '<i class="fa-solid fa-arrow-up-right-from-square" aria-hidden="true"></i> Live Demo'));

    body.append(title, description, tags, actions);
    card.append(media, body);
    projectsGrid.appendChild(card);
  });
}

/* ---- Project details modal ---- */
let modalReturnFocus = null;

function openProjectModal(index, trigger) {
  const project = myProjects[index];
  if (!project) return;
  modalReturnFocus = trigger || document.activeElement;

  let modal = document.getElementById("projectModal");
  if (!modal) {
    modal = document.createElement("div");
    modal.id = "projectModal";
    modal.className = "project-modal";
    modal.hidden = true;
    modal.innerHTML = `
      <div class="modal-content glass" role="dialog" aria-modal="true" aria-labelledby="modalTitle">
        <button class="modal-close" type="button" aria-label="Close project details">&times;</button>
        <h2 id="modalTitle"></h2>
        <div id="modalTechnologies" class="project-tags"></div>
        <div class="case-study-content">
          <h3>Project overview</h3>
          <p id="modalDescription"></p>
          <h3>Technical implementation</h3>
          <p id="modalImplementation"></p>
          <h3>Key features</h3>
          <ul id="modalFeatures"></ul>
        </div>
        <div id="modalActions" class="project-actions"></div>
      </div>`;
    document.body.appendChild(modal);
    modal.querySelector(".modal-close").addEventListener("click", closeProjectModal);
    modal.addEventListener("click", (e) => {
      if (e.target === modal) closeProjectModal();
    });
  }

  modal.querySelector("#modalTitle").textContent = project.title;
  modal.querySelector("#modalDescription").textContent = project.description;
  modal.querySelector("#modalImplementation").textContent = project.details;

  const list = modal.querySelector("#modalFeatures");
  list.replaceChildren();
  (project.features || []).forEach((f) => {
    const li = document.createElement("li");
    li.textContent = f;
    list.appendChild(li);
  });

  const techBox = modal.querySelector("#modalTechnologies");
  techBox.replaceChildren();
  project.technologies.forEach((t) => {
    const tag = document.createElement("span");
    tag.textContent = t;
    techBox.appendChild(tag);
  });

  const actions = modal.querySelector("#modalActions");
  actions.replaceChildren();
  if (isValidExternalUrl(project.github))
    actions.appendChild(makeLink(project.github, '<i class="fa-brands fa-github" aria-hidden="true"></i> View on GitHub'));
  if (isValidExternalUrl(project.demo))
    actions.appendChild(makeLink(project.demo, '<i class="fa-solid fa-arrow-up-right-from-square" aria-hidden="true"></i> Live Demo'));

  modal.hidden = false;
  document.body.style.overflow = "hidden";
  modal.querySelector(".modal-close").focus();
}

function closeProjectModal() {
  const modal = document.getElementById("projectModal");
  if (!modal || modal.hidden) return;
  modal.hidden = true;
  document.body.style.overflow = "";
  modalReturnFocus?.focus?.();
}

document.addEventListener("keydown", (e) => {
  const modal = document.getElementById("projectModal");
  if (!modal || modal.hidden) return;
  if (e.key === "Escape") closeProjectModal();
  if (e.key === "Tab") {
    /* keep keyboard focus inside the dialog */
    const focusable = modal.querySelectorAll("button, a[href]");
    const first = focusable[0];
    const last = focusable[focusable.length - 1];
    if (e.shiftKey && document.activeElement === first) {
      e.preventDefault();
      last.focus();
    } else if (!e.shiftKey && document.activeElement === last) {
      e.preventDefault();
      first.focus();
    }
  }
});

renderProjects();

/* ---- Subtle 3D tilt (fine pointers only) ---- */
const canTilt = window.matchMedia("(hover: hover) and (pointer: fine)");
projectsGrid?.addEventListener("pointermove", (e) => {
  if (!canTilt.matches || prefersReducedMotion.matches) return;
  const card = e.target.closest(".project-card");
  if (!card || (card.classList.contains("reveal") && !card.classList.contains("visible"))) return;
  const r = card.getBoundingClientRect();
  const px = (e.clientX - r.left) / r.width;
  const py = (e.clientY - r.top) / r.height;
  card.classList.add("is-tilting");
  card.style.setProperty("--ry", `${((px - 0.5) * 6).toFixed(2)}deg`);
  card.style.setProperty("--rx", `${((0.5 - py) * 5).toFixed(2)}deg`);
  card.style.setProperty("--mx", `${(px * 100).toFixed(1)}%`);
  card.style.setProperty("--my", `${(py * 100).toFixed(1)}%`);
});
projectsGrid?.addEventListener("pointerout", (e) => {
  const card = e.target.closest(".project-card");
  if (!card || card.contains(e.relatedTarget)) return;
  card.classList.remove("is-tilting");
  card.style.setProperty("--rx", "0deg");
  card.style.setProperty("--ry", "0deg");
});

/* =========================================
   6. EDUCATION TIMELINE
========================================= */
const myEducation = [
  {
    qualification: "B.E. – Artificial Intelligence & Data Science",
    institution: "Government Engineering College, Rajkot · GTU",
    year: "2023–2027",
    description: "7.57 CGPA",
  },
  {
    qualification: "H.S.C.",
    institution: "V.C. Technical H.S., Morbi · GSHSEB",
    year: "2023",
    description: "64%",
  },
  {
    qualification: "S.S.C.",
    institution: "Nirmal Vidhyalaya, Morbi · GSEB",
    year: "2021",
    description: "75.83%",
  },
];

const educationContainer = document.getElementById("educationContainer");

function renderEducation() {
  if (!educationContainer) return;
  educationContainer.replaceChildren();

  myEducation.forEach((edu, i) => {
    const item = document.createElement("li");
    item.className = "timeline-item reveal" + (i === 0 ? " is-current" : "");

    const card = document.createElement("article");
    card.className = "education-card glass";

    const year = document.createElement("span");
    year.className = "education-date";
    year.textContent = edu.year;

    const heading = document.createElement("h3");
    heading.textContent = edu.qualification;

    const inst = document.createElement("p");
    inst.className = "edu-inst";
    inst.textContent = edu.institution;

    card.append(year, heading, inst);

    if (edu.description) {
      const score = document.createElement("span");
      score.className = "edu-score";
      score.textContent = edu.description;
      card.appendChild(score);
    }

    item.appendChild(card);
    educationContainer.appendChild(item);
  });
}
renderEducation();

/* =========================================
   7. SCROLL REVEAL (run after all dynamic content exists)
========================================= */
document
  .querySelectorAll(".skills-container, .projects-grid, .about-side")
  .forEach((group) => {
    Array.from(group.children).forEach((child, i) =>
      child.style.setProperty("--i", i % 2),
    );
  });
document.querySelectorAll(".timeline").forEach((group) => {
  Array.from(group.children).forEach((child, i) => child.style.setProperty("--i", i));
});

const revealTargets = document.querySelectorAll(".reveal");
if ("IntersectionObserver" in window && !prefersReducedMotion.matches) {
  const revealObserver = new IntersectionObserver(
    (entries, observer) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add("visible");
        observer.unobserve(entry.target);
        /* once the entrance finishes, drop the transition delay so hover/tilt feels instant */
        setTimeout(() => {
          entry.target.classList.remove("reveal", "visible");
          entry.target.style.removeProperty("--i");
        }, 1500);
      });
    },
    { threshold: 0.12, rootMargin: "0px 0px -6% 0px" },
  );
  revealTargets.forEach((el) => revealObserver.observe(el));
} else {
  revealTargets.forEach((el) => el.classList.add("visible"));
}

/* =========================================
   8. NEURAL NETWORK BACKGROUND
   Lightweight canvas: drifting nodes, faint links, occasional
   signal pulses. Fewer nodes on phones; pauses when the tab is
   hidden; static frame for reduced-motion users.
========================================= */
(() => {
  const canvas = document.getElementById("techCanvas");
  const ctx = canvas?.getContext("2d", { alpha: true });
  if (!canvas || !ctx) return;

  let width = 0;
  let height = 0;
  let rafId = 0;
  let nodes = [];
  let pulses = [];
  let linkDist = 140;
  let lastPulse = 0;
  const light = () => document.body.classList.contains("light-theme");

  function resize() {
    const small = isSmallScreen();
    const dpr = Math.min(window.devicePixelRatio || 1, small ? 1 : 1.5);
    width = window.innerWidth;
    height = window.innerHeight;
    canvas.width = Math.floor(width * dpr);
    canvas.height = Math.floor(height * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    linkDist = small ? 110 : 150;
    const count = small ? 22 : Math.min(70, Math.max(30, Math.floor((width * height) / 22000)));
    nodes = Array.from({ length: count }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      vx: (Math.random() - 0.5) * 0.25,
      vy: (Math.random() - 0.5) * 0.25,
      r: Math.random() * 1.5 + 0.8,
    }));
    pulses = [];
    if (prefersReducedMotion.matches) frame(0, true);
  }

  function frame(now, once) {
    if (!once && (document.hidden || prefersReducedMotion.matches)) {
      rafId = 0;
      return;
    }
    ctx.clearRect(0, 0, width, height);
    const dot = getComputedStyle(document.body).getPropertyValue("--canvas-dot").trim() || "0, 217, 255";
    const line = getComputedStyle(document.body).getPropertyValue("--canvas-line").trim() || "0, 217, 255";
    const isLight = light();

    const links = [];
    for (let i = 0; i < nodes.length; i++) {
      for (let j = i + 1; j < nodes.length; j++) {
        const a = nodes[i];
        const b = nodes[j];
        const dx = a.x - b.x;
        const dy = a.y - b.y;
        const d = Math.hypot(dx, dy);
        if (d < linkDist) {
          const alpha = (1 - d / linkDist) * (isLight ? 0.16 : 0.2);
          ctx.strokeStyle = `rgba(${line}, ${alpha})`;
          ctx.lineWidth = 1;
          ctx.beginPath();
          ctx.moveTo(a.x, a.y);
          ctx.lineTo(b.x, b.y);
          ctx.stroke();
          links.push([a, b]);
        }
      }
    }

    for (const n of nodes) {
      if (!once) {
        n.x += n.vx;
        n.y += n.vy;
        if (n.x < -20) n.x = width + 20;
        if (n.x > width + 20) n.x = -20;
        if (n.y < -20) n.y = height + 20;
        if (n.y > height + 20) n.y = -20;
      }
      ctx.beginPath();
      ctx.arc(n.x, n.y, n.r, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(${dot}, ${isLight ? 0.45 : 0.6})`;
      ctx.fill();
    }

    /* occasional glowing signal travelling along a link */
    if (!once) {
      if (now - lastPulse > (isSmallScreen() ? 1800 : 1100) && links.length) {
        const [a, b] = links[Math.floor(Math.random() * links.length)];
        pulses.push({ a, b, t: 0 });
        lastPulse = now;
      }
      pulses = pulses.filter((p) => p.t < 1);
      for (const p of pulses) {
        p.t += 0.018;
        const x = p.a.x + (p.b.x - p.a.x) * p.t;
        const y = p.a.y + (p.b.y - p.a.y) * p.t;
        const g = ctx.createRadialGradient(x, y, 0, x, y, 9);
        g.addColorStop(0, `rgba(${dot}, ${isLight ? 0.7 : 0.95})`);
        g.addColorStop(1, `rgba(${dot}, 0)`);
        ctx.fillStyle = g;
        ctx.beginPath();
        ctx.arc(x, y, 9, 0, Math.PI * 2);
        ctx.fill();
      }
      rafId = requestAnimationFrame((t) => frame(t));
    }
  }

  function start() {
    if (rafId || document.hidden || prefersReducedMotion.matches) return;
    rafId = requestAnimationFrame((t) => frame(t));
  }
  function stop() {
    if (rafId) cancelAnimationFrame(rafId);
    rafId = 0;
  }

  let resizeTimer;
  window.addEventListener("resize", () => {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(() => {
      stop();
      resize();
      start();
    }, 150);
  });
  document.addEventListener("visibilitychange", () => (document.hidden ? stop() : start()));
  prefersReducedMotion.addEventListener?.("change", () => {
    stop();
    resize();
    start();
  });
  themeToggle?.addEventListener("click", () => {
    if (prefersReducedMotion.matches) setTimeout(() => frame(0, true), 0);
  });

  resize();
  start();
})();

/* =========================================
   9. OPENING ANIMATION
   Short (about one second) and never blocks the site.
========================================= */
(function initPreloader() {
  const pre = document.getElementById("preloader");
  const release = () => document.body.classList.add("ready");
  if (!pre) {
    document.body.classList.remove("is-loading");
    release();
    return;
  }

  const fill = document.getElementById("plFill");
  const pct = document.getElementById("plPct");
  const status = document.getElementById("plStatus");
  const steps = ["import pandas as pd", "df.describe()", "model.fit(X, y)", "ready."];
  const MIN_TIME = prefersReducedMotion.matches ? 0 : 1000;
  const MAX_TIME = 3500;
  const start = performance.now();
  let loaded = document.readyState === "complete";
  let shown = 0;
  let finished = false;

  window.addEventListener("load", () => (loaded = true), { once: true });

  function render(p) {
    const v = Math.max(0, Math.min(100, Math.round(p)));
    fill.style.width = v + "%";
    pct.textContent = v + "%";
    status.textContent = steps[Math.min(steps.length - 1, Math.floor((v / 100) * steps.length))];
  }

  function finish() {
    if (finished) return;
    finished = true;
    render(100);
    setTimeout(() => {
      pre.classList.add("is-done");
      document.body.classList.remove("is-loading");
      release();
      setTimeout(() => pre.remove(), 800);
    }, 180);
  }

  function tick(now) {
    const t = now - start;
    const target = loaded && t >= MIN_TIME ? 100 : Math.min(90, (t / Math.max(MIN_TIME, 1)) * 90);
    shown += (target - shown) * 0.16 + 0.4;
    if (shown > target) shown = target;
    render(shown);
    if ((loaded && t >= MIN_TIME && shown >= 99) || t >= MAX_TIME) return finish();
    requestAnimationFrame(tick);
  }
  requestAnimationFrame(tick);
})();
