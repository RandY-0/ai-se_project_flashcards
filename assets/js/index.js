import { fetchedDecks, getDeckByID, removeDeckByID } from "./decks.js";
import { hexToString } from "./colors.js";
import { renderCarouselView } from "./carousel.js";
import { renderDeckView } from "./deck-view.js";
import { generateModal } from "./modal.js";
import { disableSubmitBtn, showError } from "./new-deck-view.js";
import { deleteDeck, getDecks } from "./api.js";

const deckContainerEl = document.querySelector(".gallery__list");
const deckTemplateEl = document.querySelector("#deckTemplate");
const homeSection = document.querySelector("#home");
const carousalSection = document.querySelector("#carousel");
const deckSection = document.querySelector("#deck-view");
const practiceBtn = deckSection.querySelector(".gallery__practice-btn");
const newDeckSection = document.querySelector("#new-deck-view");
const newDeckBtn = document.querySelector(" #home .gallery__new-card-btn");
const notFoundSection = document.querySelector("#not-found");
const mainSection = document.querySelector(".page__main-content");
const pageEl = document.querySelector(".page");
const aboutPage = document.querySelector("#about");
const viewSections = [
  homeSection,
  notFoundSection,
  carousalSection,
  deckSection,
  newDeckSection,
  aboutPage,
];
const openModal = generateModal({
  modalEl: document.querySelector("#confirmation-modal"),
  cancelBtnEl: document.querySelector(".modal__btn_type_cancel"),
  confirmBtnEl: document.querySelector(".modal__btn_type_confirm"),
  visibleClass: "modal_visible",
});

practiceBtn.addEventListener("click", () => {
  window.location.hash = `carousel/${practiceBtn.dataset.deckId}`;
});

newDeckBtn.addEventListener("click", () => {
  window.location.hash = "new-deck-view";
});

/**
 * Hides all registered views and displays the selected one.
 *
 * @param {HTMLElement} currentSection - The section to display.
 * @param {string} display - The CSS display value to apply.
 * @returns {void}
 */
function showView(currentSection, display) {
  viewSections.forEach((section) => {
    section.style.display = "none";
  });
  currentSection.style.display = display;
}

/**
 * Creates a deck list item with its title, color, count, and actions.
 *
 * @param {{_id: string, name: string, color: string, cards: Array<{question: string, answer: string}>}} item
 *   The deck represented by the list item.
 * @returns {HTMLElement} The cloned and populated deck list item.
 */
function createDeckEl(item) {
  const cloneEl = deckTemplateEl.content.querySelector("li").cloneNode(true);

  const deckTitle = cloneEl.querySelector(".card__title");
  deckTitle.textContent = item.name;

  const deleteBtn = cloneEl.querySelector(".card__delete-btn");
  deleteBtn.addEventListener("click", () => {
    openModal(() => {
      deleteDeck(item._id)
        .then(() => {
          cloneEl.remove();
          removeDeckByID(item._id);
        })
        .catch(() => {
          showError("Can't delete deck");
        });
    });
  });

  const color = hexToString(item.color);
  cloneEl.classList.add(`card_color_${color}`);

  const deckCount = cloneEl.querySelector(".card__count");
  deckCount.textContent = `${item.cards.length} cards`;

  const deckLink = cloneEl.querySelector(".card__link");
  // deckLink.href = `#carousel/${item._id}`;
  deckLink.href = `#deck/${item._id}`;

  return cloneEl;
}

/**
 * Prepends a rendered deck item to the deck gallery.
 *
 * @param {{_id: string, name: string, color: string, cards: Array<{question: string, answer: string}>}} item
 *   The deck to add to the gallery.
 * @returns {void}
 */
function renderDeckEl(item) {
  const deckEl = createDeckEl(item);
  deckContainerEl.prepend(deckEl);
}

/**
 * Displays the home gallery and restores its page layout.
 *
 * @returns {void}
 */
function renderHomeView() {
  showView(homeSection, "block");
  mainSection.classList.remove("page__main-content_location_carousel");
  pageEl.classList.remove("page_no-mobile-bar");
}

/**
 * Displays the not-found view and restores its page layout.
 *
 * @returns {void}
 */
function renderNotFoundView() {
  showView(notFoundSection, "flex");
  mainSection.classList.remove("page__main-content_location_carousel");
  pageEl.classList.remove("page_no-mobile-bar");
}

/**
 * Displays the About view and restores its page layout.
 *
 * @returns {void}
 */
function renderAboutView() {
  showView(aboutPage, "block");
  mainSection.classList.remove("page__main-content_location_carousel");
  pageEl.classList.remove("page_no-mobile-bar");
}

/**
 * Displays the view requested by the current URL hash.
 *
 * @returns {void}
 */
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

    showView(carousalSection, "flex");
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

    showView(deckSection, "block");
    mainSection.classList.remove("page__main-content_location_carousel");
    pageEl.classList.remove("page_no-mobile-bar");
    renderDeckView(deck);
  } else if (hash === "new-deck-view") {
    showView(newDeckSection, "flex");
    mainSection.classList.remove("page__main-content_location_carousel");
    pageEl.classList.add("page_no-mobile-bar");
    disableSubmitBtn();
  } else if (hash === "about") {
    renderAboutView();
  } else {
    renderNotFoundView();
  }
}

getDecks()
  .then((decks) => {
    fetchedDecks.push(...decks);
    decks.forEach(renderDeckEl);
  })
  .catch(() => {
    showError("Can't fetch decks");
  })
  .finally(() => router());

window.addEventListener("hashchange", router);
