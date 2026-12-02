/**
 * Styled modal (bonus)
 */
function showModal(message) {
  const modal = document.getElementById("modal");
  const msgEl = document.getElementById("modal-message");
  if (!modal || !msgEl) {
    alert(message);
    return;
  }
  msgEl.textContent = message;
  modal.hidden = false;
}

function hideModal() {
  const modal = document.getElementById("modal");
  if (modal) modal.hidden = true;
}

document.addEventListener("DOMContentLoaded", () => {
  const closeBtn = document.getElementById("modal-close");
  const modal = document.getElementById("modal");
  if (closeBtn) closeBtn.addEventListener("click", hideModal);
  if (modal) {
    modal.querySelector(".modal__backdrop")?.addEventListener("click", hideModal);
  }
});
