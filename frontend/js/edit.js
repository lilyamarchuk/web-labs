/**
 * Lab 5 — Edit Page
 * GET /api/printers/:id  +  PUT /api/printers/:id
 */
(function () {
  "use strict";

  const form = document.getElementById("edit-form");
  const params = new URLSearchParams(window.location.search);
  const id = Number(params.get("id"));

  if (!id) {
    showModal("Принтер не знайдено.");
    setTimeout(() => {
      window.location.href = "index.html";
    }, 1500);
    return;
  }

  // Load printer from API
  apiGetOne(id)
    .then((printer) => {
      form.name.value = printer.name;
      form.speed.value = printer.pagesPerMinute;
      form.price.value = printer.price;
      document.getElementById("printer-id").value = printer.id;
    })
    .catch(() => {
      showModal("Принтер не знайдено.");
      setTimeout(() => {
        window.location.href = "index.html";
      }, 1500);
    });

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
      await apiUpdate(id, {
        name,
        pagesPerMinute: speedNum,
        price: priceNum,
      });
      window.location.href = "index.html";
    } catch (err) {
      showModal(err.message || "Update failed");
    }
  });
})();
