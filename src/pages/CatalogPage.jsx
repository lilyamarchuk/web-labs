import React from "react";
import ProductCard from "../components/ProductCard";
import Select from "../components/Select";
import PrimaryButton from "../components/PrimaryButton";
import "./CatalogPage.css";

const PRODUCTS = [
  {
    id: 1,
    name: "HP LaserJet Pro",
    type: "Лазерний",
    price: 8990,
    description: "Швидкий чорно-білий друк до 38 стор/хв. Двосторонній друк.",
    image: "/images/hp-laserjet.svg",
  },
  {
    id: 2,
    name: "Canon PIXMA",
    type: "Струменевий",
    price: 5490,
    description: "Система безперервної подачі чорнил. Економний кольоровий друк.",
    image: "/images/canon-pixma.svg",
  },
  {
    id: 3,
    name: "Epson EcoTank",
    type: "Струменевий",
    price: 6990,
    description: "Wi-Fi, друк з телефону. Низька вартість відбитка.",
    image: "/images/epson-ecotank.svg",
  },
  {
    id: 4,
    name: "Brother HL",
    type: "Лазерний",
    price: 6490,
    description: "Компактний лазерний принтер з Wi-Fi та двостороннім друком.",
    image: "/images/brother-hl.svg",
  },
  {
    id: 5,
    name: "Samsung Xpress",
    type: "Лазерний",
    price: 7890,
    description: "Багатофункціональний пристрій для офісу. Сканування та копіювання.",
    image: "/images/samsung-xpress.svg",
  },
  {
    id: 6,
    name: "Xerox Phaser",
    type: "Лазерний",
    price: 4590,
    description: "Надійний принтер для дому. Тиха робота та просте обслуговування.",
    image: "/images/xerox-phaser.svg",
  },
];

const TYPE_OPTIONS = [
  { value: "all", label: "Усі типи" },
  { value: "laser", label: "Лазерні" },
  { value: "inkjet", label: "Струменеві" },
];

const SORT_OPTIONS = [
  { value: "default", label: "За замовчуванням" },
  { value: "price-asc", label: "Ціна: зростаюча" },
  { value: "price-desc", label: "Ціна: спадаюча" },
];

function CatalogPage() {
  return (
    <section className="catalog">
      <h1 className="catalog__title">Каталог принтерів</h1>

      <div className="catalog__filters">
        <div className="catalog__search">
          <input
            type="text"
            className="catalog__search-input"
            placeholder="Пошук за назвою..."
          />
        </div>
        <Select
          id="type-filter"
          label="Тип"
          options={TYPE_OPTIONS}
          value="all"
          onChange={function () {}}
        />
        <Select
          id="sort-filter"
          label="Сортування"
          options={SORT_OPTIONS}
          value="default"
          onChange={function () {}}
        />
      </div>

      <div className="catalog__grid">
        {PRODUCTS.map(function (product) {
          return <ProductCard key={product.id} product={product} />;
        })}
      </div>

      <div className="catalog__action">
        <PrimaryButton>View more</PrimaryButton>
      </div>
    </section>
  );
}

export default CatalogPage;
