import { hexToString } from "./colors.js";

function renderDeckView(deck) {
  const flashcardTemplateEl = document.querySelector("#flashcard-template");
  const deckSection = document.querySelector("#deck-view");
  const deckSectionTitle = deckSection.querySelector(".gallery__title");
  const practiceBtn = deckSection.querySelector(".gallery__practice-btn");
  const deckContainerEl = deckSection.querySelector(".gallery__list");

  deckSectionTitle.textContent = deck.name;
  practiceBtn.dataset.deckId = deck.id;

  deckContainerEl.querySelectorAll("li.card").forEach((cardEl) => {
    cardEl.remove();
  });

  const color = hexToString(deck.color);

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
      cloneEl.remove();
    });

    return cloneEl;
  }

  function renderCard(cardData) {
    const cardEl = createCard(cardData);
    deckContainerEl.append(cardEl);
  }

  deck.cards.forEach(renderCard);
}

export { renderDeckView };
