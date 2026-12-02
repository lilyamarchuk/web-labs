(function () {
  "use strict";

  let currentList = [];

  const grid = document.getElementById("printers-grid");
  const noResults = document.getElementById("no-results");
  const searchInput = document.getElementById("search-input");
  const searchBtn = document.getElementById("search-btn");
  const clearBtn = document.getElementById("clear-btn");
  const sortToggle = document.getElementById("sort-toggle");
  const countBtn = document.getElementById("count-btn");
  const totalPriceEl = document.getElementById("total-price");

  function toPrinter(raw) {
    return new Printer(
      raw.id,
      raw.name,
      raw.pagesPerMinute,
      raw.price,
      raw.image,
      raw.updatedAgo
    );
  }

  function formatPrice(value) {
    return value.toLocaleString("uk-UA") + " грн";
  }

  function createCard(printer) {
    return (
      '<article class="card" data-id="' + printer.id + '">' +
        '<img class="card__image" src="' + printer.image + '" alt="' + printer.name + '" width="235" height="180">' +
        '<div class="card__body">' +
          '<h2 class="card__title">' + printer.name + "</h2>" +
          '<p class="card__desc">' + printer.description + "</p>" +
          '<p class="card__updated">Last updated ' + printer.updatedAgo + "</p>" +
          '<div class="card__actions">' +
            '<a href="edit.html?id=' + printer.id + '" class="btn btn--edit">Edit</a>' +
            '<button type="button" class="btn btn--remove" data-remove="' + printer.id + '">Remove</button>' +
          "</div>" +
        "</div>" +
      "</article>"
    );
  }

  function render(list) {
    if (list.length === 0) {
      grid.innerHTML = "";
      noResults.hidden = false;
      return;
    }
    noResults.hidden = true;
    grid.innerHTML = list.map(createCard).join("");

    grid.querySelectorAll("[data-remove]").forEach(function (btn) {
      btn.addEventListener("click", async function () {
        const id = Number(btn.getAttribute("data-remove"));
        try {
          await apiDelete(id);
          await loadList();
        } catch (err) {
          showModal(err.message || "Delete failed");
        }
      });
    });
  }

  function getParams() {
    const q = searchInput.value.trim();
    const sort = sortToggle.checked ? "price_desc" : "";
    return { q: q, sort: sort };
  }

  async function loadList() {
    try {
      const data = await apiGetAll(getParams());
      currentList = data.map(toPrinter);
      render(currentList);
    } catch (err) {
      showModal("Не вдалося завантажити дані з сервера. Запустіть backend.");
      console.error(err);
    }
  }

  function countTotal() {
    const total = currentList.reduce(function (sum, p) {
      return sum + p.price;
    }, 0);
    totalPriceEl.textContent = formatPrice(total);
  }

  searchBtn.addEventListener("click", loadList);
  searchInput.addEventListener("keydown", function (e) {
    if (e.key === "Enter") loadList();
  });

  clearBtn.addEventListener("click", function () {
    searchInput.value = "";
    sortToggle.checked = false;
    totalPriceEl.textContent = "—";
    loadList();
  });

  sortToggle.addEventListener("change", loadList);
  countBtn.addEventListener("click", countTotal);

  loadList();
})();
