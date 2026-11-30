// const confirmationModal = document.querySelector("#confirmation-modal");
// const cancelBtnEl = confirmationModal.querySelector(".modal__btn_type_cancel");
// const confirmBtnEl = confirmationModal.querySelector(
//   ".modal__btn_type_confirm",
// );

function generateModal(config) {
  return function openModal(onConfirm) {
    config.modalEl.classList.add(config.visibleClass);

    function close() {
      config.modalEl.classList.remove(config.visibleClass);
      config.confirmBtnEl &&
        config.confirmBtnEl.removeEventListener("click", handleConfirm);
      config.cancelBtnEl.removeEventListener("click", close);
    }

    function handleConfirm() {
      onConfirm && onConfirm();
      close();
    }

    config.confirmBtnEl.addEventListener("click", handleConfirm);
    config.cancelBtnEl.addEventListener("click", close);
  };
}
export { generateModal };
