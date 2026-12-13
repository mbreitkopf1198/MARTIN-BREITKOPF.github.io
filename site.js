/* ============================================================
   SITE SETTINGS — edit this block, everything else updates.
   ============================================================ */
const SITE = {
  name: "Martin Breitkopf",
  showTeaching: false,          // <- set to true to show the Teaching page + menu link
  cvFile: "cv/CV_Breitkopf.pdf" // <- put your PDF in the cv/ folder with this name
};
/* ============================================================ */

(function () {
  const page = document.body.dataset.page;
  const links = [
    ["Home", "index.html", "home"],
    ["Research", "research.html", "research"],
    ...(SITE.showTeaching ? [["Teaching", "teaching.html", "teaching"]] : []),
    ["CV", SITE.cvFile, "cv"]
  ];
  const nav = links.map(([t, h, k]) =>
    `<a href="${h}" class="${k === page ? "active" : ""}"${k === "cv" ? ' target="_blank" rel="noopener"' : ""}>${t}</a>`).join("");
  document.getElementById("topbar").innerHTML =
    `<a class="brand" href="index.html">${SITE.name}</a>
     <button class="burger" aria-label="Menu" onclick="document.getElementById('menu').classList.toggle('open')">☰</button>
     <nav id="menu">${nav}</nav>`;
  document.getElementById("footer").innerHTML =
    `© ${new Date().getFullYear()} ${SITE.name}`;
  // Auto-hide any section that contains no entries
  document.querySelectorAll('section.block').forEach(s => { if (!s.querySelector('.paper')) s.hidden = true; });
  // Hidden teaching page: bounce visitors to home
  if (page === "teaching" && !SITE.showTeaching) location.replace("index.html");
})();
