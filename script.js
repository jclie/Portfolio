const projectDetails = {
  aer: {
    label: "01 / Autonomous systems",
    title: "AER Auton",
    description:
      "A team engineering project focused on autonomous vehicle systems, Jetson development, embedded software, control logic, and communication between hardware and software.",
    tags: ["C", "C++", "ROS 2", "Embedded systems"],
    links: [
      {
        label: "Jetson repository",
        url: "https://github.com/ventiroll/FSAEDevelopment",
      },
      {
        label: "Microcontroller repository",
        url: "https://github.com/Bazzarro/AER-AUTON-Microcontroller",
      },
    ],
  },

  sushi: {
    label: "02 / Game development",
    title: "Sushi Master",
    description:
      "A game project focused on gameplay, animations, and creating a fun player experience.",
    tags: ["Unity", "C#", "Game development"],
    links: [
      {
        label: "Play Sushi Master",
        url: "https://archivces.itch.io/sushi-master",
      },
    ],
  },

  financial: {
    label: "03 / Machine learning",
    title: "Financial Classifier Tracker",
    description:
      "A Python machine-learning project that classifies financial transactions using preprocessing, feature engineering, and logistic regression.",
    tags: ["Python", "Scikit-learn", "Machine learning"],
    links: [
      {
        label: "View on GitHub",
        url: "https://github.com/jclie/Financial-Classifier-Tracker",
      },
    ],
  },
};

const fallbackRepositories = [
  ["APCSA", "APCSA projects", "Java"],
  ["ApplePicker", "A Unity game project inspired by Apple Picker.", "ShaderLab"],
  ["Blackjack", "A programming project implementing a blackjack game.", "Other"],
  ["CatBurglar", "2D game project for CS 583.", "ShaderLab"],
  ["CS460FinalProject", "Final project for CS 460.", "Java"],
  ["DebtAnalyst", "A web project for exploring debt information.", "HTML"],
  [
    "DriverDrowsiness",
    "A Python project focused on detecting driver drowsiness.",
    "Python",
  ],
  [
    "Financial-Classifier-Tracker",
    "A financial classification and tracking project.",
    "Python",
  ],
  [
    "FSAEDevelopment",
    "Jetson development for an autonomous vehicle project.",
    "C++",
  ],
  [
    "AER-AUTON-Microcontroller",
    "Microcontroller software for an autonomous vehicle project.",
    "C",
  ],
  [
    "HealthCareScheduler",
    "A scheduling project for healthcare appointments.",
    "Python",
  ],
  ["Portfolio", "Portfolio website development and design.", "JavaScript"],
  ["USCstudySpots", "A web application for finding study spots at USC.", "JavaScript"],
  ["VinBot", "A Python project built around a helpful bot experience.", "Python"],
].map(([name, description, language]) => ({
  name,
  description,
  language,
  html_url: `https://github.com/jclie/${name}`,
  fork: false,
}));

/* Project popups */

const dialog = document.querySelector(".project-dialog");
const dialogLabel = document.querySelector("#dialog-label");
const dialogTitle = document.querySelector("#dialog-title");
const dialogDescription = document.querySelector("#dialog-description");
const dialogTags = document.querySelector("#dialog-tags");
const dialogLinks = document.querySelector("#dialog-links");

document.querySelectorAll(".card-link").forEach((button) => {
  button.addEventListener("click", () => {
    const project = projectDetails[button.dataset.project];

    if (!project) {
      console.error(`No project found for: ${button.dataset.project}`);
      return;
    }

    dialogLabel.textContent = project.label;
    dialogTitle.textContent = project.title;
    dialogDescription.textContent = project.description;

    dialogTags.innerHTML = project.tags
      .map((tag) => `<span>${tag}</span>`)
      .join("");

    dialogLinks.innerHTML = project.links
      .map(
        (link) => `
          <a href="${link.url}" target="_blank" rel="noreferrer">
            ${link.label} ↗
          </a>
        `,
      )
      .join("");

    dialog.showModal();
  });
});

document.querySelector(".dialog-close").addEventListener("click", () => {
  dialog.close();
});

dialog.addEventListener("click", (event) => {
  if (event.target === dialog) {
    dialog.close();
  }
});

/* Featured project and GitHub tabs */

const tabs = document.querySelectorAll(".work-tab");
const panels = document.querySelectorAll(".work-panel");

tabs.forEach((tab) => {
  tab.addEventListener("click", () => {
    tabs.forEach((item) => {
      item.classList.remove("is-active");
      item.setAttribute("aria-selected", "false");
    });

    panels.forEach((panel) => {
      panel.hidden = true;
    });

    tab.classList.add("is-active");
    tab.setAttribute("aria-selected", "true");

    const selectedPanel = document.querySelector(`#${tab.dataset.panel}`);

    if (selectedPanel) {
      selectedPanel.hidden = false;
    }
  });
});

/* GitHub repository cards */

const repositoryGrid = document.querySelector("#repository-grid");
const visibleCount = document.querySelector("#visible-count");
const githubTotal = document.querySelector("#github-total");

let repositories = fallbackRepositories;
let activeFilter = "all";

function matchesFilter(repository) {
  if (activeFilter === "all") {
    return true;
  }

  if (activeFilter === "Other") {
    return !["Python", "JavaScript", "Java", "C", "C++"].includes(
      repository.language,
    );
  }

  return repository.language === activeFilter;
}

function renderRepositories() {
  const visibleRepositories = repositories.filter(matchesFilter);

  visibleCount.textContent = visibleRepositories.length;

  if (visibleRepositories.length === 0) {
    repositoryGrid.innerHTML =
      '<p class="empty-state">No projects match this filter yet.</p>';
    return;
  }

  repositoryGrid.innerHTML = visibleRepositories
    .map(
      (repository) => `
        <article class="repository-card">
          <div class="repository-card-header">
            <h3>${repository.name}</h3>

            <a
              class="repo-arrow"
              href="${repository.html_url}"
              target="_blank"
              rel="noreferrer"
              aria-label="Open ${repository.name} on GitHub"
            >
              ↗
            </a>
          </div>

          <p>
            ${
              repository.description ||
              "A public project from my GitHub collection."
            }
          </p>

          <div class="repository-card-footer">
            <span class="language-dot" aria-hidden="true"></span>
            <span class="language-label">
              ${repository.language || "Other"}
            </span>
            <span class="repo-type">
              ${repository.fork ? "Fork" : "Repository"}
            </span>
          </div>
        </article>
      `,
    )
    .join("");
}

document.querySelectorAll(".filter-button").forEach((button) => {
  button.addEventListener("click", () => {
    document
      .querySelector(".filter-button.is-selected")
      ?.classList.remove("is-selected");

    button.classList.add("is-selected");
    activeFilter = button.dataset.filter;

    renderRepositories();
  });
});

fetch("https://api.github.com/users/jclie/repos?per_page=100&sort=updated")
  .then((response) => {
    if (!response.ok) {
      throw new Error("Could not load repositories");
    }

    return response.json();
  })
  .then((remoteRepositories) => {
    repositories = remoteRepositories.map((repository) => ({
      name: repository.name,
      description: repository.description,
      language: repository.language || "Other",
      html_url: repository.html_url,
      fork: repository.fork,
    }));

    githubTotal.textContent = repositories.length;
    renderRepositories();
  })
  .catch(() => {
    githubTotal.textContent = repositories.length;
    renderRepositories();
  });

/* Mobile navigation */

const menuToggle = document.querySelector(".menu-toggle");
const navigation = document.querySelector(".main-nav");

menuToggle.addEventListener("click", () => {
  const isOpen = navigation.classList.toggle("is-open");

  menuToggle.setAttribute("aria-expanded", String(isOpen));
});

document.querySelectorAll(".main-nav a").forEach((link) => {
  link.addEventListener("click", () => {
    navigation.classList.remove("is-open");
    menuToggle.setAttribute("aria-expanded", "false");
  });
});

/* Footer year */

document.querySelector("#year").textContent = new Date().getFullYear();

/* Initial repository render */

renderRepositories();