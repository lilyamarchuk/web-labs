
(function () {
  "use strict";

  const form = document.getElementById("create-form");

  form.addEventListener("submit", (e) => {
    e.preventDefault();

    const name = form.name.value.trim();
    const speed = form.speed.value;
    const price = form.price.value;

    // HTML5 validity + custom checks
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

    const list = loadPrinters();
    const id = getNextId(list);
    const imgIndex = ((id - 1) % 8) + 1;
    const printer = new Printer(
      id,
      name,
      speedNum,
      priceNum,
      `img/p${imgIndex}.jpg`,
      "just now"
    );

    list.push(printer);
    savePrinters(list);

    window.location.href = "index.html";
  });
})();
