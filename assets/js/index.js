import { decks, getDeckByID } from "./decks.js";
import { hexToString } from "./colors.js";
import { renderCarouselView } from "./carousel.js";
import { renderDeckView } from "./deck-view.js";

const deckContainerEl = document.querySelector(".gallery__list");
const deckTemplateEl = document.querySelector("#deckTemplate");
const homeSection = document.querySelector("#home");
const carousalSection = document.querySelector("#carousel");
const deckSection = document.querySelector("#deck-view");
const practiceBtn = deckSection.querySelector(".gallery__practice-btn");
const notFoundSection = document.querySelector("#not-found");
const mainSection = document.querySelector(".page__main-content");
const pageEl = document.querySelector(".page");

practiceBtn.addEventListener("click", () => {
  window.location.hash = `carousel/${practiceBtn.dataset.deckId}`;
});

function renderHomeView() {
  homeSection.style.display = "block";
  notFoundSection.style.display = "none";
  carousalSection.style.display = "none";
  deckSection.style.display = "none";
  mainSection.classList.remove("page__main-content_location_carousel");
  pageEl.classList.remove("page_no-mobile-bar");

  function createDeckEl(item) {
    const cloneEl = deckTemplateEl.content.querySelector("li").cloneNode(true);

    const deckTitle = cloneEl.querySelector(".card__title");
    deckTitle.textContent = item.name;

    const deleteBtn = cloneEl.querySelector(".card__delete-btn");
    deleteBtn.addEventListener("click", () => {
      cloneEl.remove();
    });

    const color = hexToString(item.color);
    cloneEl.classList.add(`card_color_${color}`);

    const deckCount = cloneEl.querySelector(".card__count");
    deckCount.textContent = `${item.cards.length} cards`;

    const deckLink = cloneEl.querySelector(".card__link");
    // deckLink.href = `#carousel/${item.id}`;
    deckLink.href = `#deck/${item.id}`;

    return cloneEl;
  }

  function renderDeckEl(item) {
    const deckEl = createDeckEl(item);
    deckContainerEl.prepend(deckEl);
  }

  deckContainerEl.querySelectorAll("li.card").forEach((cardEl) => {
    cardEl.remove();
  });

  decks.forEach(renderDeckEl);
}

function renderNotFoundView() {
  homeSection.style.display = "none";
  notFoundSection.style.display = "flex";
  carousalSection.style.display = "none";
  deckSection.style.display = "none";
  mainSection.classList.remove("page__main-content_location_carousel");
  pageEl.classList.remove("page_no-mobile-bar");
}

function router() {
  const hash = window.location.hash.slice(1) || "home";

  if (hash === "" || hash === "home") {
    renderHomeView();
  } else if (hash.startsWith("carousel/")) {
    const deckId = hash.split("/")[1];
    const deck = getDeckByID(deckId);

    if (!deck) {
      renderNotFoundView();

      //guard clause -emergency stop button for the function-
      return;
    }

    homeSection.style.display = "none";
    notFoundSection.style.display = "none";
    carousalSection.style.display = "flex";
    deckSection.style.display = "none";
    mainSection.classList.add("page__main-content_location_carousel");
    pageEl.classList.add("page_no-mobile-bar");

    renderCarouselView(deck);
  } else if (hash.startsWith("deck/")) {
    const deckId = hash.split("/")[1];
    const deck = getDeckByID(deckId);

    if (!deck) {
      renderNotFoundView();

      //guard clause -emergency stop button for the function-
      return;
    }

    homeSection.style.display = "none";
    notFoundSection.style.display = "none";
    carousalSection.style.display = "none";
    deckSection.style.display = "block";
    mainSection.classList.remove("page__main-content_location_carousel");
    pageEl.classList.remove("page_no-mobile-bar");
    renderDeckView(deck);
  } else {
    renderNotFoundView();
  }
}

window.addEventListener("DOMContentLoaded", router);
window.addEventListener("hashchange", router);
