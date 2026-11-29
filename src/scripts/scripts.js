// Gallery images, imported so webpack copies them into the build and gives back their URLs.
// Grid cards use the 480px thumbnails where one exists (srcset picks the full image on high-DPI
// screens); the lightbox always shows the full 1200px screenshot.
import homeFull from "../images/home.jpg";
import aboutFull from "../images/about.png";
import aboutThumb from "../images/imf__about--thumb.png";
import servicesFull from "../images/services.png";
import servicesThumb from "../images/imf__services--thumb.png";
import newsFull from "../images/news.png";
import newsThumb from "../images/imf__news--thumb.png";
import calendarFull from "../images/calendar.png";
import calendarThumb from "../images/imf__calendar--thumb.png";
import collaborationFull from "../images/collaboration.png";
import collaborationThumb from "../images/imf__collaboration--thumb.png";
import fpoFull from "../images/fpo.png";
import fpoThumb from "../images/imf__fpo--thumb.png";
import gridSpecFull from "../images/grid-spec.png";

if (window.__imfExhibitsInit) {
  // Guards against the gallery being built twice if this script is
  // ever included on the page more than once (e.g. a dev server or
  // bundler that injects it twice on hot-reload).
  console.warn("IMFintranet script.js loaded more than once — skipping duplicate init.");
} else {
  window.__imfExhibitsInit = true;
  initExhibits();
}

function initExhibits() {
var exhibits = [
    { src: homeFull, title: "Homepage", desc: "Top-news carousel, personalised ‘My Links’ rail, and a live notices feed built to the design team’s grid.", tall: true },
    { src: aboutFull, thumb: aboutThumb, title: "About Us — mega menu", desc: "A five-column flyout menu reused across every top-level section of the site, built once and wired for hover and keyboard states.", tall: true },
    { src: servicesFull, thumb: servicesThumb, title: "Services & Resources", desc: "Category browser paired with a curated ‘Working With…’ rail, matching the Fund’s existing information-architecture pattern.", tall: false },
    { src: newsFull, thumb: newsThumb, title: "News and Video", desc: "Featured-story module with thumbnail rail and category filters — the same template later reused for Notices and Staff News.", tall: false },
    { src: calendarFull, thumb: calendarThumb, title: "Events calendar", desc: "Full month grid with inline RSVP states, alongside a collapsible topic-filter sidebar for Fundwide events.", tall: false },
    { src: collaborationFull, thumb: collaborationThumb, title: "Collaboration directory", desc: "Fundwide and department workspace listings with expandable ‘Show more’ groups and a live activity feed.", tall: false },
    { src: fpoFull, thumb: fpoThumb, title: "Services Portal detail", desc: "Individual service page using a ‘for placement only’ hero pattern while final photography was in sign-off.", tall: false },
    { src: gridSpecFull, title: "Responsive grid specification", desc: "660 / 330 / 300px column breakpoints annotated for the About Us template — part of the reusable-layout documentation handed to QA.", tall: true }
  ];

  var grid = document.getElementById("exhibit-grid");
  grid.innerHTML = ""; // defensive: never build on top of existing cards
  exhibits.forEach(function (ex, i) {
    var btn = document.createElement("button");
    btn.className = "exhibit" + (ex.tall ? " tall" : "");
    btn.type = "button";
    btn.setAttribute("aria-label", "Open exhibit " + (i + 1) + ": " + ex.title);
    btn.innerHTML =
      '<span class="frame"><img src="' + (ex.thumb || ex.src) + '"' +
        (ex.thumb ? ' srcset="' + ex.thumb + ' 480w, ' + ex.src + ' 1200w" sizes="(max-width: 700px) 92vw, 420px"' : '') +
        ' alt="' + ex.title + ' screenshot" loading="lazy"><span class="zoom-hint">View full — &#8599;</span></span>' +
      '<span class="caption"><span class="fig mono">FIG.&nbsp;' + String(i + 1).padStart(2, "0") + '</span>' +
      '<span class="cap-text"><span class="title">' + ex.title + '</span><span class="desc">' + ex.desc + '</span></span></span>';
    btn.addEventListener("click", function () { openLightbox(i); });
    grid.appendChild(btn);
  });

  var lb = document.getElementById("lightbox");
  var lbImg = document.getElementById("lb-img");
  var lbTitle = document.getElementById("lb-title");
  var lbDesc = document.getElementById("lb-desc");
  var lbRef = document.getElementById("lb-ref");
  var current = 0;

  function openLightbox(i) {
    current = i;
    renderLightbox();
    lb.classList.add("open");
    document.body.style.overflow = "hidden";
  }
  function closeLightbox() {
    lb.classList.remove("open");
    document.body.style.overflow = "";
  }
  function renderLightbox() {
    var ex = exhibits[current];
    lbImg.src = ex.src;
    lbImg.alt = ex.title + " screenshot";
    lbTitle.textContent = ex.title;
    lbDesc.textContent = ex.desc;
    lbRef.textContent = "FIG. " + String(current + 1).padStart(2, "0") + " / " + String(exhibits.length).padStart(2, "0");
  }
  document.getElementById("lb-close").addEventListener("click", closeLightbox);
  document.getElementById("lb-prev").addEventListener("click", function () { current = (current - 1 + exhibits.length) % exhibits.length; renderLightbox(); });
  document.getElementById("lb-next").addEventListener("click", function () { current = (current + 1) % exhibits.length; renderLightbox(); });
  lb.addEventListener("click", function (e) { if (e.target === lb) closeLightbox(); });
  document.addEventListener("keydown", function (e) {
    if (!lb.classList.contains("open")) return;
    if (e.key === "Escape") closeLightbox();
    if (e.key === "ArrowLeft") { current = (current - 1 + exhibits.length) % exhibits.length; renderLightbox(); }
    if (e.key === "ArrowRight") { current = (current + 1) % exhibits.length; renderLightbox(); }
  });
}
