import React, { useState, useEffect } from "react";
import { getProducts } from "../api/productsApi";
import ProductCard from "../components/ProductCard";
import Select from "../components/Select";
import Loader from "../components/Loader";
import "./CatalogPage.css";

const TYPE_OPTIONS = [
  { value: "all", label: "All types" },
  { value: "Laser", label: "Laser" },
  { value: "Inkjet", label: "Inkjet" },
];

const SORT_OPTIONS = [
  { value: "default", label: "Default" },
  { value: "price-asc", label: "Price: low to high" },
  { value: "price-desc", label: "Price: high to low" },
];

function CatalogPage() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [search, setSearch] = useState("");
  const [typeFilter, setTypeFilter] = useState("all");
  const [sort, setSort] = useState("default");

  useEffect(
    function () {
      setLoading(true);
      setError("");

      var params = {};
      if (typeFilter !== "all") {
        params.type = typeFilter;
      }

      getProducts(params)
        .then(function (response) {
          setProducts(response.data);
          setLoading(false);
        })
        .catch(function () {
          setError(
            "Failed to load products. Make sure the server is running on port 3001."
          );
          setLoading(false);
        });
    },
    [typeFilter]
  );

  var filtered = products.filter(function (item) {
    var query = search.trim().toLowerCase();
    if (query === "") {
      return true;
    }
    return (
      item.name.toLowerCase().indexOf(query) !== -1 ||
      item.description.toLowerCase().indexOf(query) !== -1 ||
      item.brand.toLowerCase().indexOf(query) !== -1
    );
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
      <h1 className="catalog__title">Catalog</h1>

      <div className="catalog__filters">
        <div className="catalog__search">
          <input
            type="text"
            className="catalog__search-input"
            placeholder="Search by name..."
            value={search}
            onChange={function (e) {
              setSearch(e.target.value);
            }}
          />
        </div>
        <Select
          id="type-filter"
          label="Type"
          options={TYPE_OPTIONS}
          value={typeFilter}
          onChange={function (e) {
            setTypeFilter(e.target.value);
          }}
        />
        <Select
          id="sort-filter"
          label="Sort"
          options={SORT_OPTIONS}
          value={sort}
          onChange={function (e) {
            setSort(e.target.value);
          }}
        />
      </div>

      {loading && <Loader />}

      {!loading && error && <p className="catalog__empty">{error}</p>}

      {!loading && !error && filtered.length === 0 && (
        <p className="catalog__empty">Nothing found</p>
      )}

      {!loading && !error && filtered.length > 0 && (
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
