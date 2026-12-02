import React from "react";
import { Link } from "react-router-dom";
import { useSelector } from "react-redux";
import Navigation from "./Navigation";
import "./Header.css";

function Header() {
  const items = useSelector(function (state) {
    return state.items;
  });

  var totalQty = items.reduce(function (sum, item) {
    return sum + item.quantity;
  }, 0);

  return (
    <header className="header">
      <div className="header__inner">
        <Link to="/" className="header__logo">
          <span className="header__logo-box">P</span>
          <span className="header__logo-text">My Printers</span>
        </Link>
        <Navigation cartCount={totalQty} />
      </div>
    </header>
  );
}

export default Header;
