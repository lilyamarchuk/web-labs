import React, { useState, useEffect } from "react";
import { useParams, Link } from "react-router-dom";
import { useDispatch } from "react-redux";
import { getProductById } from "../api/productsApi";
import { addToCart } from "../redux/actions";
import PrimaryButton from "../components/PrimaryButton";
import Loader from "../components/Loader";
import "./ItemPage.css";

function ItemPage() {
  const { id } = useParams();
  const dispatch = useDispatch();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [color, setColor] = useState("");
  const [quantity, setQuantity] = useState(1);
  const [added, setAdded] = useState(false);

  useEffect(
    function () {
      setLoading(true);
      setError("");
      setAdded(false);

      getProductById(id)
        .then(function (response) {
          setProduct(response.data);
          var colors = response.data.colors || ["Black"];
          setColor(colors[0]);
          setQuantity(1);
          setLoading(false);
        })
        .catch(function () {
          setError("Product not found");
          setLoading(false);
        });
    },
    [id]
  );

  function handleAddToCart() {
    if (!product) {
      return;
    }
    dispatch(
      addToCart({
        id: product.id,
        name: product.name,
        price: product.price,
        image: product.image,
        brand: product.brand,
        type: product.type,
        colors: product.colors || ["Black"],
        color: color,
        quantity: quantity,
      })
    );
    setAdded(true);
  }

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

  var colors = product.colors || ["Black"];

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

          <div className="item-page__option">
            <label className="item-page__label" htmlFor="item-color">
              Color
            </label>
            <select
              id="item-color"
              className="item-page__select"
              value={color}
              onChange={function (e) {
                setColor(e.target.value);
                setAdded(false);
              }}
            >
              {colors.map(function (c) {
                return (
                  <option key={c} value={c}>
                    {c}
                  </option>
                );
              })}
            </select>
          </div>

          <div className="item-page__option">
            <label className="item-page__label" htmlFor="item-qty">
              Quantity
            </label>
            <div className="item-page__qty">
              <button
                type="button"
                className="item-page__qty-btn"
                onClick={function () {
                  setQuantity(function (q) {
                    return q > 1 ? q - 1 : 1;
                  });
                  setAdded(false);
                }}
              >
                -
              </button>
              <input
                id="item-qty"
                className="item-page__qty-input"
                type="number"
                min="1"
                value={quantity}
                onChange={function (e) {
                  var value = Number(e.target.value);
                  if (value >= 1) {
                    setQuantity(value);
                    setAdded(false);
                  }
                }}
              />
              <button
                type="button"
                className="item-page__qty-btn"
                onClick={function () {
                  setQuantity(function (q) {
                    return q + 1;
                  });
                  setAdded(false);
                }}
              >
                +
              </button>
            </div>
          </div>

          <div className="item-page__actions">
            <PrimaryButton onClick={handleAddToCart}>Add to cart</PrimaryButton>
            <Link to="/catalog" className="item-page__secondary">
              Back to catalog
            </Link>
          </div>
          {added && (
            <p className="item-page__added">Added to cart</p>
          )}
        </div>
      </div>
    </section>
  );
}

export default ItemPage;
