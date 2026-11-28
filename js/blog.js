// Blog listing: the cards are in the HTML (build.py); this only filters them by topic.
const chips = document.querySelector("[data-categories]");
const cards = document.querySelectorAll("[data-feed] .post-card");

chips.addEventListener("click", (e) => {
  const b = e.target.closest("button[data-cat]");
  if (!b) return;
  chips.querySelectorAll("button").forEach((x) => x.setAttribute("aria-pressed", String(x === b)));
  cards.forEach((c) => { c.hidden = b.dataset.cat !== "" && !c.dataset.cats.split(" ").includes(b.dataset.cat); });
});
