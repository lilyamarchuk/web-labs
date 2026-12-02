import React from "react";
import { Link } from "react-router-dom";
import { useSelector, useDispatch } from "react-redux";
import {
  removeFromCart,
  increaseQuantity,
  decreaseQuantity,
  changeCartColor,
  clearCart,
} from "../redux/actions";
import PrimaryButton from "../components/PrimaryButton";
import "./CartPage.css";

function CartPage() {
  const items = useSelector(function (state) {
    return state.items;
  });
  const dispatch = useDispatch();

  var total = items.reduce(function (sum, item) {
    return sum + item.price * item.quantity;
  }, 0);

  if (items.length === 0) {
    return (
      <section className="cart-page">
        <h1 className="cart-page__title">Shopping cart</h1>
        <p className="cart-page__empty">Your cart is empty</p>
        <Link to="/catalog">
          <PrimaryButton>Go to catalog</PrimaryButton>
        </Link>
      </section>
    );
  }

  return (
    <section className="cart-page">
      <div className="cart-page__header">
        <h1 className="cart-page__title">Shopping cart</h1>
        <button
          type="button"
          className="cart-page__clear"
          onClick={function () {
            dispatch(clearCart());
          }}
        >
          Clear cart
        </button>
      </div>

      <div className="cart-page__list">
        {items.map(function (item) {
          return (
            <article key={item.cartItemId} className="cart-item">
              <div className="cart-item__image">
                <img src={item.image} alt={item.name} />
              </div>
              <div className="cart-item__info">
                <Link
                  to={"/item/" + item.id}
                  className="cart-item__name"
                >
                  {item.name}
                </Link>
                <p className="cart-item__meta">
                  {item.brand} · {item.type}
                </p>
                <p className="cart-item__price">{item.price} UAH</p>

                <div className="cart-item__controls">
                  <div className="cart-item__field">
                    <label className="cart-item__label">Color</label>
                    <select
                      className="cart-item__select"
                      value={item.color}
                      onChange={function (e) {
                        dispatch(
                          changeCartColor(item.cartItemId, e.target.value)
                        );
                      }}
                    >
                      {(item.colors || [item.color]).map(function (c) {
                        return (
                          <option key={c} value={c}>
                            {c}
                          </option>
                        );
                      })}
                    </select>
                  </div>

                  <div className="cart-item__field">
                    <label className="cart-item__label">Quantity</label>
                    <div className="cart-item__qty">
                      <button
                        type="button"
                        className="cart-item__qty-btn"
                        onClick={function () {
                          dispatch(decreaseQuantity(item.cartItemId));
                        }}
                      >
                        -
                      </button>
                      <span className="cart-item__qty-value">
                        {item.quantity}
                      </span>
                      <button
                        type="button"
                        className="cart-item__qty-btn"
                        onClick={function () {
                          dispatch(increaseQuantity(item.cartItemId));
                        }}
                      >
                        +
                      </button>
                    </div>
                  </div>
                </div>
              </div>

              <div className="cart-item__side">
                <p className="cart-item__subtotal">
                  {item.price * item.quantity} UAH
                </p>
                <button
                  type="button"
                  className="cart-item__remove"
                  onClick={function () {
                    dispatch(removeFromCart(item.cartItemId));
                  }}
                >
                  Remove
                </button>
              </div>
            </article>
          );
        })}
      </div>

      <div className="cart-page__footer">
        <p className="cart-page__total">
          Total: <strong>{total} UAH</strong>
        </p>
        <Link to="/catalog">
          <PrimaryButton>Continue shopping</PrimaryButton>
        </Link>
      </div>
    </section>
  );
}

export default CartPage;
