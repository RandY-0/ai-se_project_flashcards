const baseUrl = "https://se-flashcards-api.en.tripleten-services.com/v1";
const headers = {
  "Content-Type": "application/json",
  Authorization: "01a28747-cf9b-73a8-be2c-fdb86097b84a",
};

/**
 * Parses a successful API response as JSON or rejects with its HTTP status.
 *
 * @param {Response} res - The response returned by fetch.
 * @returns {Promise<any>} The parsed response body.
 */
function processResponse(res) {
  if (res.ok) {
    return res.json();
  }
  return Promise.reject(`Error: ${res.status}`);
}

/**
 * Fetches all decks from the API.
 *
 * @returns {Promise<Array<{_id: string, name: string, color: string, cards: Array<{question: string, answer: string}>}>>}
 *   The fetched decks.
 */
function getDecks() {
  return fetch(`${baseUrl}/decks`, { headers }).then(processResponse);
}

/**
 * Deletes a deck from the API.
 *
 * @param {string} deckId - The ID of the deck to delete.
 * @returns {Promise<any>} The parsed API response.
 */
function deleteDeck(deckId) {
  return fetch(`${baseUrl}/decks/${deckId}`, {
    method: "DELETE",
    headers,
  }).then(processResponse);
}

/**
 * Creates a deck through the API.
 *
 * @param {{name: string, color: string, cards: Array<{question: string, answer: string}>}} deckData
 *   The deck data to create.
 * @returns {Promise<{_id: string, name: string, color: string, cards: Array<{question: string, answer: string}>}>}
 *   The created deck returned by the API.
 */
function addDeck(deckData) {
  return fetch(`${baseUrl}/decks`, {
    method: "POST",
    headers,
    body: JSON.stringify(deckData),
  }).then(processResponse);
}

export { addDeck, deleteDeck, getDecks };
