import React, { useState, useEffect } from "react";
import { useParams, Link } from "react-router-dom";
import { getProductById } from "../api/productsApi";
import PrimaryButton from "../components/PrimaryButton";
import Loader from "../components/Loader";
import "./ItemPage.css";

function ItemPage() {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(
    function () {
      setLoading(true);
      setError("");

      getProductById(id)
        .then(function (response) {
          setProduct(response.data);
          setLoading(false);
        })
        .catch(function () {
          setError("Product not found");
          setLoading(false);
        });
    },
    [id]
  );

  if (loading) {
    return (
      <section className="item-page">
        <Loader />
      </section>
    );
  }

  if (error || !product) {
    return (
      <section className="item-page">
        <p className="item-page__not-found">{error || "Product not found"}</p>
        <Link to="/catalog">
          <PrimaryButton>Back to catalog</PrimaryButton>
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
          <p className="item-page__brand">Brand: {product.brand}</p>
          <p className="item-page__price">{product.price} UAH</p>
          <p className="item-page__desc">{product.description}</p>
          <div className="item-page__actions">
            <PrimaryButton>Add to cart</PrimaryButton>
            <Link to="/catalog" className="item-page__secondary">
              Back to catalog
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}

export default ItemPage;
