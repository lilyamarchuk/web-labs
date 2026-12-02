import React from "react";
import { Link } from "react-router-dom";
import PrimaryButton from "./PrimaryButton";
import "./ProductCard.css";

function ProductCard({ product }) {
  var colors = product.colors || [];

  return (
    <article className="product-card">
      <div className="product-card__image">
        <img
          className="product-card__img"
          src={product.image}
          alt={product.name}
        />
      </div>
      <div className="product-card__body">
        <h3 className="product-card__title">{product.name}</h3>
        <p className="product-card__type">{product.type}</p>
        <p className="product-card__price">{product.price} UAH</p>
        {colors.length > 0 && (
          <p className="product-card__colors">
            Colors: {colors.join(", ")}
          </p>
        )}
        <p className="product-card__text">{product.description}</p>
        <div className="product-card__action">
          <Link to={"/item/" + product.id}>
            <PrimaryButton>View more</PrimaryButton>
          </Link>
        </div>
      </div>
    </article>
  );
}

export default ProductCard;
