// const confirmationModal = document.querySelector("#confirmation-modal");
// const cancelBtnEl = confirmationModal.querySelector(".modal__btn_type_cancel");
// const confirmBtnEl = confirmationModal.querySelector(
//   ".modal__btn_type_confirm",
// );

/**
 * Creates a function that opens a modal and wires up its confirmation controls.
 *
 * @param {{modalEl: HTMLElement, cancelBtnEl: HTMLElement, confirmBtnEl: HTMLElement, visibleClass: string}} config
 *   The modal elements and visible CSS class.
 * @returns {function(function(): void=): void} A function that opens the modal.
 */
function generateModal(config) {
  /**
   * Shows the modal and registers its confirm and cancel handlers.
   *
   * @param {function(): void} [onConfirm] - The action to run when confirmed.
   * @returns {void}
   */
  function openModal(onConfirm) {
    config.modalEl.classList.add(config.visibleClass);

    /**
     * Hides the modal and removes its event handlers.
     *
     * @returns {void}
     */
    function close() {
      config.modalEl.classList.remove(config.visibleClass);
      config.confirmBtnEl &&
        config.confirmBtnEl.removeEventListener("click", handleConfirm);
      config.cancelBtnEl.removeEventListener("click", close);
    }

    /**
     * Runs the confirmation action, if provided, then closes the modal.
     *
     * @returns {void}
     */
    function handleConfirm() {
      onConfirm && onConfirm();
      close();
    }

    config.confirmBtnEl.addEventListener("click", handleConfirm);
    config.cancelBtnEl.addEventListener("click", close);
  }

  return openModal;
}
export { generateModal };
