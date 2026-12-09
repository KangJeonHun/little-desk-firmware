"use strict";

const filters = document.querySelector(".filters");
const cards = document.querySelectorAll("[data-group]");

filters.hidden = false;
filters.addEventListener("click", (event) => {
  const choice = event.target.closest("button[data-filter]");
  if (!choice) return;
  for (const button of filters.querySelectorAll("button")) {
    button.setAttribute("aria-pressed", String(button === choice));
  }
  for (const card of cards) {
    card.hidden = choice.dataset.filter !== "전체" && card.dataset.group !== choice.dataset.filter;
  }
});

const viewer = document.querySelector(".viewer");
const title = viewer.querySelector("h2");
const largeImage = viewer.querySelector("img");
let lastLink;

document.addEventListener("click", (event) => {
  const link = event.target.closest("a[data-image-title]");
  if (!link || event.defaultPrevented || event.button !== 0 || event.ctrlKey ||
      event.shiftKey || event.metaKey || event.altKey || typeof viewer.showModal !== "function") return;
  event.preventDefault();
  lastLink = link;
  title.textContent = link.dataset.imageTitle;
  largeImage.alt = link.querySelector("img")?.alt || link.dataset.imageTitle;
  largeImage.src = link.href;
  viewer.querySelector(".viewer-original").href = link.href;
  viewer.showModal();
});

viewer.addEventListener("click", (event) => {
  if (event.target !== viewer) return;
  const box = viewer.getBoundingClientRect();
  if (event.clientX < box.left || event.clientX > box.right ||
      event.clientY < box.top || event.clientY > box.bottom) viewer.close();
});

viewer.addEventListener("close", () => {
  if (viewer.open) return;
  largeImage.removeAttribute("src");
  lastLink?.focus({ preventScroll: true });
});
