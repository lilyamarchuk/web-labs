/**
 * Lab 5 — Create Page
 * POST /api/printers
 */
(function () {
  "use strict";

  const form = document.getElementById("create-form");

  form.addEventListener("submit", async (e) => {
    e.preventDefault();

    const name = form.name.value.trim();
    const speed = form.speed.value;
    const price = form.price.value;

    if (!form.checkValidity()) {
      showModal("Oh snap! Change a few things up and try submitting again.");
      form.reportValidity();
      return;
    }

    if (name.length < 2) {
      showModal("Назва має містити щонайменше 2 символи.");
      return;
    }

    const speedNum = Number(speed);
    const priceNum = Number(price);

    if (!Number.isFinite(speedNum) || speedNum < 1) {
      showModal("Швидкість друку має бути додатним числом.");
      return;
    }

    if (!Number.isFinite(priceNum) || priceNum < 1) {
      showModal("Ціна має бути додатним числом.");
      return;
    }

    try {
      await apiCreate({
        name,
        pagesPerMinute: speedNum,
        price: priceNum,
      });
      window.location.href = "index.html";
    } catch (err) {
      showModal(err.message || "Create failed");
    }
  });
})();
