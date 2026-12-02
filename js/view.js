(function () {
  "use strict";

  let allPrinters = loadPrinters();
  let currentList = [...allPrinters];

  const grid = document.getElementById("printers-grid");
  const noResults = document.getElementById("no-results");
  const searchInput = document.getElementById("search-input");
  const searchBtn = document.getElementById("search-btn");
  const clearBtn = document.getElementById("clear-btn");
  const sortToggle = document.getElementById("sort-toggle");
  const countBtn = document.getElementById("count-btn");
  const totalPriceEl = document.getElementById("total-price");

  function formatPrice(value) {
    return value.toLocaleString("uk-UA") + " грн";
  }

  function createCard(printer) {
    return `
      <article class="card" data-id="${printer.id}">
        <img class="card__image" src="${printer.image}" alt="${printer.name}" width="235" height="180">
        <div class="card__body">
          <h2 class="card__title">${printer.name}</h2>
          <p class="card__desc">${printer.description}</p>
          <p class="card__updated">Last updated ${printer.updatedAgo}</p>
          <div class="card__actions">
            <a href="edit.html?id=${printer.id}" class="btn btn--edit">Edit</a>
            <button type="button" class="btn btn--remove" data-remove="${printer.id}">Remove</button>
          </div>
        </div>
      </article>
    `;
  }

  function render(list) {
    if (list.length === 0) {
      grid.innerHTML = "";
      noResults.hidden = false;
      return;
    }
    noResults.hidden = true;
    grid.innerHTML = list.map(createCard).join("");

    grid.querySelectorAll("[data-remove]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const id = Number(btn.getAttribute("data-remove"));
        allPrinters = allPrinters.filter((p) => p.id !== id);
        savePrinters(allPrinters);
        applySearch();
      });
    });
  }

  function applySearch() {
    const query = searchInput.value.trim().toLowerCase();
    if (!query) {
      currentList = [...allPrinters];
    } else {
      currentList = allPrinters.filter(
        (p) =>
          p.name.toLowerCase().includes(query) ||
          String(p.pagesPerMinute).includes(query) ||
          String(p.price).includes(query)
      );
    }
    if (sortToggle.checked) applySort();
    else render(currentList);
  }

  function applySort() {
    if (sortToggle.checked) {
      currentList = [...currentList].sort((a, b) => b.price - a.price);
    } else {
      const query = searchInput.value.trim().toLowerCase();
      currentList = !query
        ? [...allPrinters]
        : allPrinters.filter(
            (p) =>
              p.name.toLowerCase().includes(query) ||
              String(p.pagesPerMinute).includes(query) ||
              String(p.price).includes(query)
          );
    }
    render(currentList);
  }

  function countTotal() {
    const total = currentList.reduce((sum, p) => sum + p.price, 0);
    totalPriceEl.textContent = formatPrice(total);
  }

  searchBtn.addEventListener("click", applySearch);
  searchInput.addEventListener("keydown", (e) => {
    if (e.key === "Enter") applySearch();
  });

  clearBtn.addEventListener("click", () => {
    searchInput.value = "";
    sortToggle.checked = false;
    currentList = [...allPrinters];
    totalPriceEl.textContent = "—";
    render(currentList);
  });

  sortToggle.addEventListener("change", applySort);
  countBtn.addEventListener("click", countTotal);

  render(currentList);
})();
