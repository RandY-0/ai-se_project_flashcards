import { fetchedDecks } from "./decks.js";
import { addDeck } from "./api.js";

const HEX_DIGITS = /^[0-9a-fA-F]{6}$/;

const form = document.querySelector("#new-deck-form");
const submitBtn = form.querySelector(".new-deck-view__create-deck-btn");
const textarea = form.querySelector(".new-deck-view__textarea");
const errorModal = document.querySelector("#error-modal");
const closeBtn = errorModal.querySelector(".modal__btn_type_close");
const errorMsg = errorModal.querySelector(".modal__error");

/**
 * Displays an error message in the error modal.
 *
 * @param {string|Error} message - The error text or error to display.
 * @returns {void}
 */
function showError(message) {
  errorMsg.textContent = message;
  errorModal.classList.add("modal_visible");
}

/**
 * Enables the new-deck form's submit button.
 *
 * @returns {void}
 */
function disableSubmitBtn() {
  submitBtn.disabled = false;
}

closeBtn.addEventListener("click", function () {
  errorModal.classList.remove("modal_visible");
  errorMsg.textContent = "";
});

/**
 * Checks whether a deck name is a string between 2 and 80 characters long.
 *
 * @param {*} name - The value to validate as a deck name.
 * @returns {string|null} The valid name, or null if it is invalid.
 */
function validateName(name) {
  if (typeof name != "string" || name.length < 2 || name.length > 80) {
    return null;
  }
  return name;
}

/**
 * Parses JSON text, returning null when parsing fails or the JSON value is null.
 *
 * @param {string} jsonString - The JSON text to parse.
 * @returns {*} The parsed JSON value, or null if parsing fails or the JSON value is null.
 */
function parseJSON(jsonString) {
  try {
    return JSON.parse(jsonString);
  } catch {
    return null;
  }
}

/**
 * Returns a consistent lowercase hex color string with a leading "#".
 * Accepts values with or without a leading "#". Returns "#64d583" as a
 * fallback if the value is missing or not a valid 6-digit hex.
 *
 * @param {string|undefined} color
 * @returns {string}
 */
function normalizeColor(color) {
  if (!color) return "#64d583";
  const hex = color.startsWith("#") ? color.slice(1) : color;
  if (!HEX_DIGITS.test(hex)) return "#64d583";
  return "#" + hex.toLowerCase();
}

form.addEventListener("submit", (e) => {
  e.preventDefault();

  //   const formData = Object.fromEntries(new FormData(form));
  const formData = new FormData(e.target);
  const data = Object.fromEntries(formData.entries());
  const jsonData = parseJSON(textarea.value);
  if (jsonData === null || typeof jsonData !== "object") {
    showError("The deck JSON must be a valid object.");
    return;
  }

  const colorValue = normalizeColor(data.color);
  let isValid = true;

  if (
    typeof jsonData.color === "string" &&
    jsonData.color.toLowerCase() !== colorValue
  ) {
    showError(
      `The selected color (${colorValue}) conflicts with the deck color (${jsonData.color}).`,
    );
    return;
  }

  if (validateName(jsonData.name) === null) {
    isValid = false;
    showError("Name must be a string between 2 and 80 characters.");
  }
  if (!Array.isArray(jsonData.cards)) {
    isValid = false;
    showError("Cards must be an array.");
  }

  if (!isValid) {
    return;
  }
  const deckData = {
    name: jsonData.name,
    cards: jsonData.cards,
    color: colorValue,
  };
  addDeck(deckData)
    .then((newDeck) => {
      const createdDeck = {
        ...deckData,
        ...newDeck,
        cards:
          Array.isArray(newDeck.cards) && newDeck.cards.length > 0
            ? newDeck.cards
            : deckData.cards,
      };
      fetchedDecks.push(createdDeck);
      window.location.hash = "deck/" + createdDeck._id;
    })
    .catch(showError);
});

export { disableSubmitBtn, showError };
