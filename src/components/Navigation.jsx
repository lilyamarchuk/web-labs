import React from "react";
import "./Navigation.css";

function Navigation() {
  return (
    <nav className="nav">
      <ul className="nav__list">
        <li>
          <a href="#home" className="nav__link nav__link--active">
            Home
          </a>
        </li>
        <li>
          <a href="#catalog" className="nav__link">
            Catalog
          </a>
        </li>
        <li>
          <a href="#cart" className="nav__link">
            Cart
          </a>
        </li>
      </ul>
    </nav>
  );
}

export default Navigation;
