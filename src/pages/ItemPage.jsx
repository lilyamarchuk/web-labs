import React from "react";
import { useParams, Link } from "react-router-dom";
import { useProducts } from "../context/ProductsContext";
import PrimaryButton from "../components/PrimaryButton";
import "./ItemPage.css";

function ItemPage() {
  const { id } = useParams();
  const products = useProducts();
  const product = products.find(function (item) {
    return String(item.id) === String(id);
  });

  if (!product) {
    return (
      <section className="item-page">
        <p className="item-page__not-found">Товар не знайдено</p>
        <Link to="/catalog">
          <PrimaryButton>До каталогу</PrimaryButton>
        </Link>
      </section>
    );
  }

  return (
    <section className="item-page">
      <div className="item-page__breadcrumb">
        <Link to="/catalog" className="item-page__back">
          Catalog / Item
        </Link>
      </div>
      <div className="item-page__card">
        <div className="item-page__image-wrap">
          <img
            className="item-page__img"
            src={product.image}
            alt={product.name}
          />
        </div>
        <div className="item-page__info">
          <p className="item-page__type">{product.type}</p>
          <h1 className="item-page__title">{product.name}</h1>
          <p className="item-page__brand">Бренд: {product.brand}</p>
          <p className="item-page__price">{product.price} грн</p>
          <p className="item-page__desc">{product.description}</p>
          <div className="item-page__actions">
            <PrimaryButton>Додати в кошик</PrimaryButton>
            <Link to="/catalog" className="item-page__secondary">
              Назад до каталогу
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}

export default ItemPage;
