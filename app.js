const projects = {
  panelly: {
    file: "FILE 001",
    type: "Solo build",
    title: "Panelly",
    subtitle: "Manga discovery and reading platform.",
    role: "Designer + Developer",
    year: "2026",
    stack: "HTML · CSS · JavaScript · AniList API · MangaDex API · Local Storage · Vercel",
    status: "Live build",
    previewType: "iframe",
    previewUrl: "https://panelly-delta.vercel.app/",
    description: "Panelly is a manga discovery and reading interface that combines series discovery, manga information, available chapters, bookmarks, and reading progress.",
    contribution: [
      "Designed the responsive interface and visual identity.",
      "Built search, browse, detail, and reader experiences.",
      "Used AniList for catalog information and MangaDex for available hosted chapters.",
      "Added bookmarks and Continue Reading using Local Storage.",
      "Deployed and tested the project on Vercel."
    ],
    links: [
      { label: "Live site ↗", url: "https://panelly-delta.vercel.app/" },
      { label: "GitHub ↗", url: "https://github.com/lexyian/Panelly" }
    ]
  },

  noircinema: {
    file: "FILE 002",
    type: "Solo build",
    title: "NOIR Cinema",
    subtitle: "Cinema website with a dynamic movie catalogue and movie-management workflow.",
    role: "Designer + Developer",
    year: "2026",
    stack: "HTML · CSS · JavaScript · Node.js · Express · MongoDB Atlas · Cloudinary · Vercel",
    status: "Live deployment",
    previewType: "iframe",
    previewUrl: "https://noir-cinema-project-fixed.vercel.app/",
    description: "NOIR Cinema is a cinema-themed web application built around a movie catalogue and movie-management workflow. Its frontend communicates with an Express API, movie records are stored in MongoDB Atlas, and poster images are hosted through Cloudinary.",
    contribution: [
      "Designed and developed the cinema website interface.",
      "Connected the frontend to Express API routes for movie listing and movie management.",
      "Implemented persistent movie records using MongoDB Atlas.",
      "Integrated Cloudinary for poster uploads and persistent image storage.",
      "Configured the project for deployment on Vercel."
    ],
    links: [
      { label: "Open live NOIR Cinema ↗", url: "https://noir-cinema-project-fixed.vercel.app/" }
    ]
  },

  hirelens: {
    file: "FILE 003",
    type: "Solo build",
    title: "HireLens",
    subtitle: "Browser-based interview practice for students, fresh graduates, and job seekers.",
    role: "Designer + Developer",
    year: "2026",
    stack: "HTML5 · CSS3 · Vanilla JavaScript · Web Speech API · Local Storage · Vercel",
    status: "Core features complete · Deployed",
    preview: "",
    fallback: "HL / 003",
    description: "HireLens is a browser-based interview practice application that lets users configure a session by job position, interview category, difficulty, and question count. Users can answer by typing or browser-supported speech recognition, then review their responses with word counts, filler-word counts, session statistics, and rule-based self-improvement suggestions. Session data is saved in the browser with Local Storage. It does not currently provide AI-powered answer evaluation, user accounts, or cloud synchronization.",
    contribution: [
      "Designed and developed the multi-page HireLens interface and interview workflow.",
      "Built session setup for job position, interview type, difficulty, and question count.",
      "Created question flows for behavioral, general HR, mixed, and role-related technical practice.",
      "Implemented typed responses and browser speech recognition with a typing fallback.",
      "Added a session timer, question navigation, progress tracking, and answer saving.",
      "Built a results review with answer completion, duration, word counts, filler-word counts, and rule-based improvement prompts.",
      "Used Local Storage to keep interview session data in the user's browser."
    ],
    links: [
      { label: "Open live HireLens ↗", url: "https://hirelens-chi-eight.vercel.app/" },
      { label: "GitHub repository ↗", url: "https://github.com/lexyian/hirelens" }
    ]
  },

  auragen: {
    file: "FILE 004",
    type: "Solo concept",
    title: "AURA//GEN",
    subtitle: "Planned interactive generative art studio and installable PWA.",
    role: "Designer + Developer",
    year: "2026",
    stack: "HTML · CSS · Vanilla JavaScript · Canvas API · Local Storage · PWA concepts",
    status: "Concept in development",
    preview: "",
    fallback: "AURA / 004",
    description: "AURA//GEN is a planned generative art studio where movement, mood, color, and code shape interactive visuals. The concept includes a Canvas-based visual engine, presets, local saving, and image export.",
    contribution: [
      "Developed the visual direction and interaction concept.",
      "Planned a Canvas-based generator with multiple visual modes.",
      "Outlined mood-based presets and live visual controls.",
      "Planned local saving, PNG export, and installable PWA support."
    ],
    links: []
  },

  eduhub: {
    file: "FILE 005",
    type: "Team project",
    title: "EduHub",
    subtitle: "K–12 educational platform with resources, study tools, and learning activities.",
    role: "Frontend Contributor + QA Tester",
    year: "2026",
    stack: "HTML · CSS · JavaScript · GitHub",
    status: "Completed academic project",
    preview: "assets/images/learning_resource.jpeg",
    description: "EduHub is a team-built educational platform. My work went beyond QA: I built the Learning Resources experience shown in this portfolio, including the resource browsing page and PDF resource viewer.",
    contribution: [
      "Built the Learning Resources page shown in the project screenshots.",
      "Built the PDF resource viewing experience used to open and navigate learning materials.",
      "Worked with the team on frontend integration.",
      "Tested pages and interactive features for bugs and usability issues.",
      "Helped verify fixes before submission."
    ],
    links: [
      { label: "GitHub ↗", url: "https://github.com/villgrum/EduHub" }
    ]
  },

  wanlab: {
    file: "FILE 006",
    type: "Pair laboratory",
    title: "WAN Technologies Lab",
    subtitle: "Router-to-router WAN configuration using PPP and static routing.",
    role: "Network Configuration",
    year: "2026",
    stack: "Cisco Packet Tracer · PPP · IPv4 · Static Routing · Ping · Traceroute",
    status: "Completed laboratory",
    preview: "assets/images/wan-topology.png",
    previewClass: "topology",
    description: "A WAN Technologies laboratory connecting an HQ network and a branch network through two routers, with PPP on the serial link and route verification across both LANs.",
    contribution: [
      "Configured the HQ and branch network devices with my laboratory partner.",
      "Set up the serial WAN connection between the two routers.",
      "Verified PPP and interface status using Cisco IOS commands.",
      "Checked routing tables and static routes.",
      "Validated end-device connectivity using ping and traceroute."
    ],
    links: []
  },

  hintayan: {
    file: "FILE 007",
    type: "Creative project",
    title: "Hin(taya)n",
    subtitle: "Short-film post-production project.",
    role: "Editor",
    year: "2026",
    stack: "DaVinci Resolve · Edit · Color · Fairlight",
    status: "Academic film project",
    preview: "",
    fallback: "H(T) / 007",
    description: "Hin(taya)n is a short-film project where I handled editing work across the main film and promotional cuts, with attention to pacing, transitions, color, audio, titles, and continuity.",
    contribution: [
      "Edited the full film and promotional cuts.",
      "Worked on pacing, transitions, and continuity.",
      "Developed separate visual looks for present-day and flashback scenes.",
      "Handled audio cleanup, ambience, and supporting sound effects.",
      "Built titles and other post-production elements in DaVinci Resolve."
    ],
    links: []
  },

  smartflow: {
    file: "FILE 008",
    type: "Team capstone · Technology development",
    title: "SmartFlow",
    subtitle: "SMARTFLOW: An IoT-Assisted Water Flow Anomaly Detection and Leak-Alert Decision-Support System Using Machine Learning for a Selected Water District in Cavite.",
    role: "System Analyst",
    year: "2026",
    stack: "React.js · Flutter · Node.js · Express.js · PostgreSQL · Python · Scikit-learn · IoT sensors / microcontroller · JWT · Agile Scrum",
    status: "Title approved · In planning",
    preview: "",
    fallback: "SMARTFLOW / 008",
    description: "SMARTFLOW is a planned web and mobile decision-support system proposed for a selected water district in Dasmariñas, Cavite. Planned features include IoT water-flow monitoring, machine-learning anomaly detection, automated alerts, a web monitoring dashboard, mobile field-inspection management, historical reporting, and role-based access control. Alerts indicate potential anomalies only; they do not confirm a leak or identify its location. Physical inspection remains necessary. The proposed project aligns with SDGs 6, 9, and 11.",
    contribution: [
      "Assigned as System Analyst for the team capstone project.",
      "Planning the system scope around water-flow monitoring, anomaly alerts, and field-inspection support.",
      "The analyst documentation and modeling deliverables remain to be confirmed; no requirements, use cases, DFD, ERD, or SRS are presented as completed."
    ],
    links: []
  }
};

const projectDialog =
  document.getElementById(
    "projectDialog"
  );

const dialogClose =
  document.getElementById(
    "dialogClose"
  );

const dialogFile =
  document.getElementById(
    "dialogFile"
  );

const dialogPreview =
  document.getElementById(
    "dialogPreview"
  );

const dialogType =
  document.getElementById(
    "dialogType"
  );

const dialogTitle =
  document.getElementById(
    "dialogTitle"
  );

const dialogSubtitle =
  document.getElementById(
    "dialogSubtitle"
  );

const dialogRole =
  document.getElementById(
    "dialogRole"
  );

const dialogYear =
  document.getElementById(
    "dialogYear"
  );

const dialogStack =
  document.getElementById(
    "dialogStack"
  );

const dialogStatus =
  document.getElementById(
    "dialogStatus"
  );

const dialogDescription =
  document.getElementById(
    "dialogDescription"
  );

const dialogContribution =
  document.getElementById(
    "dialogContribution"
  );

const dialogLinks =
  document.getElementById(
    "dialogLinks"
  );

const jumpButton =
  document.getElementById(
    "jumpButton"
  );

const jumpDialog =
  document.getElementById(
    "jumpDialog"
  );

const jumpClose =
  document.getElementById(
    "jumpClose"
  );

const randomProjectButton =
  document.getElementById(
    "randomProjectButton"
  );

const scrollProgress =
  document.getElementById(
    "scrollProgress"
  );

const emailButton =
  document.getElementById(
    "emailButton"
  );

const emailStatus =
  document.getElementById(
    "emailStatus"
  );

const wanTopologyImage =
  document.getElementById(
    "wanTopologyImage"
  );

const wanPlaceholder =
  document.getElementById(
    "wanPlaceholder"
  );

function renderDialogPreview(
  project
) {
  dialogPreview.className =
    "dialog-preview";

  if (
    project.previewType === "iframe" &&
    project.previewUrl
  ) {
    dialogPreview.classList.add(
      "noir-dialog-preview"
    );

    dialogPreview.innerHTML = `
      <iframe
        src="${project.previewUrl}"
        title="${project.title} live preview"
        loading="lazy"
        referrerpolicy="strict-origin-when-cross-origin"
      ></iframe>
    `;

    return;
  }

  if (
    project.preview
  ) {
    if (
      project.previewClass
    ) {
      dialogPreview.classList.add(
        project.previewClass
      );
    }

    dialogPreview.innerHTML = `
      <img
        src="${project.preview}"
        alt="${project.title} project preview"
      >
    `;

    return;
  }

  dialogPreview.classList.add(
    "no-image"
  );

  dialogPreview.textContent =
    project.fallback ||
    project.title;
}

function openProject(
  projectKey
) {
  const project =
    projects[projectKey];

  if (!project) {
    return;
  }

  dialogFile.textContent =
    project.file;

  dialogType.textContent =
    project.type;

  dialogTitle.textContent =
    project.title;

  dialogSubtitle.textContent =
    project.subtitle;

  dialogRole.textContent =
    project.role;

  dialogYear.textContent =
    project.year;

  dialogStack.textContent =
    project.stack;

  dialogStatus.textContent =
    project.status;

  dialogDescription.textContent =
    project.description;

  dialogContribution.innerHTML =
    project.contribution
      .map(
        (item) =>
          `<li>${item}</li>`
      )
      .join("");

  if (
    project.links.length
  ) {
    dialogLinks.innerHTML =
      project.links
        .map(
          (link) => `
            <a
              class="button button-dark"
              href="${link.url}"
              target="_blank"
              rel="noreferrer"
            >
              ${link.label}
            </a>
          `
        )
        .join("");
  } else {
    dialogLinks.innerHTML = `
      <span
        class="button button-light"
        aria-disabled="true"
      >
        Link coming later
      </span>
    `;
  }

  renderDialogPreview(
    project
  );

  document.body
    .classList.add(
      "dialog-open"
    );

  projectDialog.showModal();
}

function closeProject() {
  if (
    projectDialog.open
  ) {
    projectDialog.close();
  }

  document.body
    .classList.remove(
      "dialog-open"
    );
}

document
  .querySelectorAll(
    "[data-project]"
  )
  .forEach(
    (button) => {
      button.addEventListener(
        "click",
        () => {
          openProject(
            button.dataset.project
          );
        }
      );
    }
  );

dialogClose.addEventListener(
  "click",
  closeProject
);

projectDialog.addEventListener(
  "click",
  (event) => {
    if (
      event.target ===
      projectDialog
    ) {
      closeProject();
    }
  }
);

projectDialog.addEventListener(
  "close",
  () => {
    document.body
      .classList.remove(
        "dialog-open"
      );
  }
);

jumpButton.addEventListener(
  "click",
  () => {
    jumpDialog.showModal();
  }
);

jumpClose.addEventListener(
  "click",
  () => {
    jumpDialog.close();
  }
);

jumpDialog
  .querySelectorAll(
    "[data-jump]"
  )
  .forEach(
    (button) => {
      button.addEventListener(
        "click",
        () => {
          const target =
            document.getElementById(
              button.dataset.jump
            );

          jumpDialog.close();

          target?.scrollIntoView({
            behavior:
              "smooth"
          });
        }
      );
    }
  );

document.addEventListener(
  "keydown",
  (event) => {
    const activeElement =
      document.activeElement;

    const tagName =
      activeElement?.tagName;

    if (
      event.key === "/" &&
      tagName !== "INPUT" &&
      tagName !== "TEXTAREA" &&
      !projectDialog.open
    ) {
      event.preventDefault();

      if (
        !jumpDialog.open
      ) {
        jumpDialog.showModal();
      }
    }

    if (
      event.key ===
        "Escape" &&
      jumpDialog.open
    ) {
      jumpDialog.close();
    }
  }
);

randomProjectButton.addEventListener(
  "click",
  () => {
    const keys =
      [
        "panelly",
        "noircinema",
        "hirelens",
        "auragen",
        "eduhub",
        "wanlab",
        "hintayan",
        "smartflow"
      ];

    const randomKey =
      keys[
        Math.floor(
          Math.random() *
          keys.length
        )
      ];

    document
      .getElementById(
        randomKey
      )
      ?.scrollIntoView({
        behavior:
          "smooth"
      });
  }
);

function updateScrollProgress() {
  const totalHeight =
    document.documentElement
      .scrollHeight -
    window.innerHeight;

  const percentage =
    totalHeight > 0
      ? (
          window.scrollY /
          totalHeight
        ) * 100
      : 0;

  scrollProgress.style.width =
    `${Math.min(
      100,
      Math.max(
        0,
        percentage
      )
    )}%`;
}

window.addEventListener(
  "scroll",
  updateScrollProgress,
  {
    passive: true
  }
);

updateScrollProgress();

if (
  wanTopologyImage
) {
  wanTopologyImage.addEventListener(
    "load",
    () => {
      wanPlaceholder.style.display =
        "none";
    }
  );

  wanTopologyImage.addEventListener(
    "error",
    () => {
      wanTopologyImage.style.display =
        "none";

      wanPlaceholder.style.display =
        "grid";
    }
  );
}

const portfolioEmail = "lexpanerio@gmail.com";

if (
  portfolioEmail
) {
  emailButton.textContent =
    "Copy email";
}

emailButton.addEventListener(
  "click",
  async () => {
    if (
      !portfolioEmail
    ) {
      emailStatus.textContent =
        "Add your portfolio email inside app.js before publishing.";

      return;
    }

    try {
      await navigator
        .clipboard
        .writeText(
          portfolioEmail
        );

      emailStatus.textContent =
        "Email copied.";
    } catch {
      emailStatus.textContent =
        portfolioEmail;
    }
  }
);
