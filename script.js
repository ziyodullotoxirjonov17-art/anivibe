const trending = [
  ["Starlight Quest","Fantasy • 24 eps","SUB","A"],
  ["Tokyo Requiem","Action • 12 eps","NEW","B"],
  ["Moonlit Academy","Romance • 18 eps","SUB","C"],
  ["The Last Ronin","Drama • 10 eps","NEW","D"],
  ["Crystal Knights","Adventure • 24 eps","SUB","E"],
  ["Neon Genesis","Sci-Fi • 26 eps","DUB","F"]
];

const palettes = [
  ["#7d89cc","#eac4ae","#edb9a1","#352d49"],
  ["#cc6d7d","#efb18d","#dca18f","#202338"],
  ["#9bb4da","#f2b9bc","#f1cfba","#6c4764"],
  ["#b95f56","#d9a07a","#d9ad9a","#33252d"],
  ["#5e79a9","#a8d1c3","#d3ab91","#6a4e42"],
  ["#745ea5","#d68a9c","#efbba5","#28233d"]
];

function card(item, index) {
  const [title, info, badge, letter] = item;
  const p = palettes[index % palettes.length];
  return `
    <article class="anime-card" data-title="${title}">
      <div class="poster">
        <div class="poster-art" style="--p1:${p[0]};--p2:${p[1]};--skin:${p[2]};--hair:${p[3]}"></div>
        <span class="poster-badge">${badge}</span>
        <span class="episode-badge">${String(index + 1).padStart(2,"0")} / 24</span>
      </div>
      <h3>${title}</h3>
      <p>${info}</p>
    </article>`;
}

document.querySelector("#trending-grid").innerHTML = trending.map(card).join("");

const season = trending.slice().reverse().map((item, i) => [
  item[0],
  ["Fantasy","Action","Romance","Drama","Adventure","Sci-Fi"][i] + " • Episode " + (i + 3),
  i % 2 ? "NEW" : "SUB",
  item[3]
]);
document.querySelector("#season-grid").innerHTML = season.map(card).join("");

const searchPanel = document.querySelector(".search-panel");
const searchInput = document.querySelector(".search-box input");
document.querySelector(".search-toggle").addEventListener("click", () => {
  searchPanel.classList.add("open");
  searchPanel.setAttribute("aria-hidden","false");
  setTimeout(() => searchInput.focus(), 200);
});
document.querySelector(".search-close").addEventListener("click", closeSearch);
searchPanel.addEventListener("click", e => { if (e.target === searchPanel) closeSearch(); });
document.addEventListener("keydown", e => {
  if (e.key === "Escape") closeSearch();
});
function closeSearch() {
  searchPanel.classList.remove("open");
  searchPanel.setAttribute("aria-hidden","true");
  searchInput.blur();
}

document.querySelectorAll(".dot").forEach(dot => {
  dot.addEventListener("click", () => {
    document.querySelectorAll(".dot").forEach(d => d.classList.remove("active"));
    dot.classList.add("active");
  });
});

const toast = document.querySelector(".toast");
document.querySelector("#add-list").addEventListener("click", e => {
  const span = e.currentTarget.querySelector("span");
  span.textContent = span.textContent === "Added" ? "Add to list" : "Added";
  toast.textContent = span.textContent === "Added" ? "Added to your list" : "Removed from your list";
  toast.classList.add("show");
  setTimeout(() => toast.classList.remove("show"), 1800);
});
document.querySelector("#watch-now").addEventListener("click", () => {
  toast.textContent = "Starting episode 1...";
  toast.classList.add("show");
  setTimeout(() => toast.classList.remove("show"), 1800);
});
