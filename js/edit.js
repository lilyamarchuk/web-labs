
(function () {
  "use strict";

  const form = document.getElementById("edit-form");
  const params = new URLSearchParams(window.location.search);
  const id = Number(params.get("id"));

  const list = loadPrinters();
  const printer = list.find((p) => p.id === id);

  if (!printer) {
    showModal("Принтер не знайдено.");
    setTimeout(() => {
      window.location.href = "index.html";
    }, 1500);
    return;
  }

  form.name.value = printer.name;
  form.speed.value = printer.pagesPerMinute;
  form.price.value = printer.price;
  document.getElementById("printer-id").value = printer.id;

  form.addEventListener("submit", (e) => {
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

    const idx = list.findIndex((p) => p.id === id);
    if (idx === -1) {
      showModal("Принтер не знайдено.");
      return;
    }

    list[idx] = new Printer(
      id,
      name,
      speedNum,
      priceNum,
      list[idx].image,
      "just now"
    );
    savePrinters(list);

    window.location.href = "index.html";
  });
})();
