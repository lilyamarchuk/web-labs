import React, { useState } from "react";
import { useProducts } from "../context/ProductsContext";
import ProductCard from "../components/ProductCard";
import Select from "../components/Select";
import "./CatalogPage.css";

const TYPE_OPTIONS = [
  { value: "all", label: "Усі типи" },
  { value: "Лазерний", label: "Лазерні" },
  { value: "Струменевий", label: "Струменеві" },
];

const SORT_OPTIONS = [
  { value: "default", label: "За замовчуванням" },
  { value: "price-asc", label: "Ціна: зростаюча" },
  { value: "price-desc", label: "Ціна: спадаюча" },
];

function CatalogPage() {
  const products = useProducts();
  const [search, setSearch] = useState("");
  const [typeFilter, setTypeFilter] = useState("all");
  const [sort, setSort] = useState("default");

  var filtered = products.filter(function (item) {
    var matchType = typeFilter === "all" || item.type === typeFilter;
    var query = search.trim().toLowerCase();
    var matchSearch =
      query === "" ||
      item.name.toLowerCase().indexOf(query) !== -1 ||
      item.description.toLowerCase().indexOf(query) !== -1 ||
      item.brand.toLowerCase().indexOf(query) !== -1;
    return matchType && matchSearch;
  });

  if (sort === "price-asc") {
    filtered = filtered.slice().sort(function (a, b) {
      return a.price - b.price;
    });
  } else if (sort === "price-desc") {
    filtered = filtered.slice().sort(function (a, b) {
      return b.price - a.price;
    });
  }

  return (
    <section className="catalog">
      <h1 className="catalog__title">Каталог принтерів</h1>

      <div className="catalog__filters">
        <div className="catalog__search">
          <input
            type="text"
            className="catalog__search-input"
            placeholder="Пошук за назвою..."
            value={search}
            onChange={function (e) {
              setSearch(e.target.value);
            }}
          />
        </div>
        <Select
          id="type-filter"
          label="Тип"
          options={TYPE_OPTIONS}
          value={typeFilter}
          onChange={function (e) {
            setTypeFilter(e.target.value);
          }}
        />
        <Select
          id="sort-filter"
          label="Сортування"
          options={SORT_OPTIONS}
          value={sort}
          onChange={function (e) {
            setSort(e.target.value);
          }}
        />
      </div>

      {filtered.length === 0 ? (
        <p className="catalog__empty">Нічого не знайдено</p>
      ) : (
        <div className="catalog__grid">
          {filtered.map(function (product) {
            return <ProductCard key={product.id} product={product} />;
          })}
        </div>
      )}
    </section>
  );
}

export default CatalogPage;
