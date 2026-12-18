import { hexToString } from "./colors.js";
import { generateModal } from "./modal.js";

/**
 * Renders the cards belonging to a deck in the deck detail view.
 *
 * @param {{_id: string, name: string, color: string, cards: Array<{question: string, answer: string}>}} deck
 *   The deck to render.
 * @returns {void}
 */
function renderDeckView(deck) {
  const flashcardTemplateEl = document.querySelector("#flashcard-template");
  const deckSection = document.querySelector("#deck-view");
  const deckSectionTitle = deckSection.querySelector(".gallery__title");
  const practiceBtn = deckSection.querySelector(".gallery__practice-btn");
  const deckContainerEl = deckSection.querySelector(".gallery__list");
  const openModal = generateModal({
    modalEl: document.querySelector("#confirmation-modal"),
    cancelBtnEl: document.querySelector(".modal__btn_type_cancel"),
    confirmBtnEl: document.querySelector(".modal__btn_type_confirm"),
    visibleClass: "modal_visible",
  });

  deckSectionTitle.textContent = deck.name;
  practiceBtn.dataset.deckId = deck._id;

  deckContainerEl.querySelectorAll("li.card").forEach((cardEl) => {
    cardEl.remove();
  });

  const color = hexToString(deck.color);

  /**
   * Creates a flashcard element for a question and answer.
   *
   * @param {{question: string, answer: string}} cardData - The card content.
   * @returns {HTMLElement} The rendered flashcard element.
   */
  function createCard(cardData) {
    const cloneEl = flashcardTemplateEl.content
      .querySelector("li")
      .cloneNode(true);
    const cardTitle = cloneEl.querySelector(".card__title");
    const cardFlipBtn = cloneEl.querySelector(".gallery__btn_type_flip");
    const deleteBtn = cloneEl.querySelector(".card__delete-btn");
    let showingQuestion = true;

    cardTitle.textContent = cardData.question;
    cloneEl.classList.add(`card_color_${color}`);
    cardFlipBtn.setAttribute("aria-label", "Show answer");

    cardFlipBtn.addEventListener("click", () => {
      showingQuestion = !showingQuestion;
      cardTitle.textContent = showingQuestion
        ? cardData.question
        : cardData.answer;
      cloneEl.classList.toggle("carousel__card_color_white", !showingQuestion);
      //   cardFlipBtn.setAttribute(
      //     "aria-label",
      //     showingQuestion ? "Show answer" : "Show question",
      //   );
    });

    deleteBtn.addEventListener("click", () => {
      openModal(() => cloneEl.remove());
    });

    return cloneEl;
  }

  /**
   * Adds a rendered flashcard to the deck view.
   *
   * @param {{question: string, answer: string}} cardData - The card content.
   * @returns {void}
   */
  function renderCard(cardData) {
    const cardEl = createCard(cardData);
    deckContainerEl.append(cardEl);
  }

  deck.cards.forEach(renderCard);
}

export { renderDeckView };
