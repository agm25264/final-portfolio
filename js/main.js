document.getElementById("year").textContent = new Date().getFullYear();

const projectGrid = document.getElementById("project-grid");

projectGrid.innerHTML = projects.map((project) => `
  <article class="project-card">
    <div class="project-preview">
      ${project.image
        ? `<button class="gallery-trigger" type="button" data-project="${project.title}" aria-label="Open ${project.title} image gallery"><img src="${project.image}" alt="${project.alt}" loading="lazy"></button>`
        : project.document
        ? `<a class="document-preview" href="${project.document}" target="_blank" rel="noopener" aria-label="Open the Monster Ultra Razz Rush marketing presentation PDF"><strong>Monster Ultra<br>Razz Rush</strong><span>View presentation PDF ↗</span></a>`
        : `<div class="abstract-preview" data-type="${project.type}" aria-hidden="true"><strong>${project.title}</strong></div>`}
    </div>
    <div class="project-body">
      <span class="project-course">${project.course}</span>
      <h3>${project.title}</h3>
      <p>${project.description}</p>
      <div class="project-tags">${project.tags.map((tag) => `<span>${tag}</span>`).join("")}</div>
      ${project.note ? `<p class="project-note">${project.note}</p>` : ""}
      ${project.prototypeUrl ? `<a class="project-action" href="${project.prototypeUrl}" target="_blank" rel="noopener">View Figma prototype <span aria-hidden="true">↗</span></a>` : ""}
      ${project.pageUrl ? `<a class="project-action" href="${project.pageUrl}" target="_blank" rel="noopener">View HTML page <span aria-hidden="true">↗</span></a>` : ""}
      ${project.document ? `<a class="project-action" href="${project.document}" target="_blank" rel="noopener">View marketing presentation <span aria-hidden="true">↗</span></a>` : ""}
    </div>
  </article>
`).join("");

const galleryDialog = document.getElementById("gallery-dialog");
const dialogContent = document.getElementById("dialog-content");
const galleryImages = [
  ["Home.jpg", "Forever Paws homepage"],
  ["Pet-Browser.jpg", "Pet browser"],
  ["Adoption-App.jpg", "Adoption application"],
  ["AI-Pet-Match.jpg", "Pet-matching questionnaire"],
  ["About.jpg", "About page"],
  ["Volunteers.jpg", "Volunteer information"],
  ["Bella.jpg", "Individual pet profile: Bella"],
  ["Brian.jpg", "Individual pet profile: Brian"],
  ["Buddy.jpg", "Individual pet profile: Buddy"],
  ["Chicken-Nugget.jpg", "Individual pet profile: Chicken Nugget"],
  ["Jack.jpg", "Individual pet profile: Jack"],
  ["Leo.jpg", "Individual pet profile: Leo"],
  ["Loki.jpg", "Individual pet profile: Loki"],
  ["Luna.jpg", "Individual pet profile: Luna"],
  ["Max.jpg", "Individual pet profile: Max"]
];

document.querySelector("[data-gallery='forever-paws']")?.addEventListener("click", () => {
  dialogContent.innerHTML = galleryImages.map(([file, caption]) => `
    <figure>
      <img src="assets/images/forever-paws/${file}" alt="${caption}" loading="lazy">
      <figcaption>${caption}</figcaption>
    </figure>
  `).join("");
  galleryDialog.showModal();
});

const projectFolders = {
  "Virtual Design Lab": "virtual-design-lab",
  "Local Marketplace Finder": "local-marketplace-finder",
  "Cosmic Archive": "cosmic-archive",
  "Monster Ultra Razz Rush": "marketing-project",
  "JavaScript Calculator": "js-calculator",
  "Python Text File Analyzer": "python-txt-file",
  "Streamlit Study Planner": "streamlit-study-planner",
  "Animation Testing Site": "animation-test-site",
  "Game Design Hub": "bootstrap-site"
};

projectGrid.addEventListener("click", (event) => {
  const trigger = event.target.closest(".gallery-trigger");
  if (!trigger) return;
  const project = projects.find((item) => item.title === trigger.dataset.project);
  if (!project?.gallery) return;
  const folder = projectFolders[project.title];
  const base = folder === "streamlit-study-planner"
    ? "assets/images/study-planner"
    : `project-images/${folder}`;

  const renderFigure = (file) => {
    const label = project.galleryCaptions?.[file] || (project.title === "Streamlit Study Planner"
      ? (file === "study-planner.png" ? "Streamlit Study Planner application interface" : "Streamlit Study Planner source code")
      : `${project.title} project screenshot: ${file.replace(/\.(png|jpg|jpeg)$/i, "")}`);
    const alt = project.title === "Monster Ultra Razz Rush"
      ? label
      : `${project.title} screenshot: ${label}`;
    return `
      <figure>
        <img src="${base}/${file}" alt="${alt}" loading="lazy">
        <figcaption>${label}</figcaption>
      </figure>
    `;
  };

  const isMarketplace = project.title === "Local Marketplace Finder";
  dialogContent.classList.toggle("marketplace-gallery", isMarketplace);
  if (isMarketplace) {
    const galleryGroups = [
      { title: "Desktop Screens", files: project.gallery.filter((file) => file.startsWith("desktop/")) },
      { title: "Mobile Screens", files: project.gallery.filter((file) => file.startsWith("mobile/")) }
    ];
    dialogContent.innerHTML = galleryGroups.map((group) => `
      <section class="gallery-group">
        <h2>${group.title}</h2>
        <div class="gallery-group-grid ${group.title === "Mobile Screens" ? "gallery-group-grid--mobile" : ""}">
          ${group.files.map(renderFigure).join("")}
        </div>
      </section>
    `).join("");
  } else {
    dialogContent.innerHTML = project.gallery.map(renderFigure).join("");
  }
  galleryDialog.showModal();
});

galleryDialog.querySelector(".dialog-close").addEventListener("click", () => galleryDialog.close());
galleryDialog.addEventListener("click", (event) => {
  if (event.target === galleryDialog) galleryDialog.close();
});
