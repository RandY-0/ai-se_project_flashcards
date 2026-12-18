const fetchedDecks = [];

/**
 * Finds a fetched deck by its database ID.
 *
 * @param {string} deckId - The database ID of the deck to find.
 * @returns {{_id: string, name: string, color: string, cards: Array<{question: string, answer: string}>}|undefined}
 *   The matching deck, or undefined if no deck has that ID.
 */
function getDeckByID(deckId) {
  return fetchedDecks.find((deck) => deck._id === deckId);
}

/**
 * Removes a fetched deck from the array by its database ID.
 *
 * @param {string} deckId - The database ID of the deck to remove.
 * @returns {void}
 */
function removeDeckByID(deckId) {
  const index = fetchedDecks.findIndex((deck) => deck._id === deckId);
  if (index !== -1) {
    fetchedDecks.splice(index, 1);
  }
}

export { fetchedDecks, getDeckByID, removeDeckByID };
