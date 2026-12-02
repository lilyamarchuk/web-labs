import React from "react";
import { NavLink } from "react-router-dom";
import "./Navigation.css";

function Navigation({ cartCount }) {
  return (
    <nav className="nav">
      <ul className="nav__list">
        <li>
          <NavLink
            to="/"
            end
            className={function (props) {
              return props.isActive ? "nav__link nav__link--active" : "nav__link";
            }}
          >
            Home
          </NavLink>
        </li>
        <li>
          <NavLink
            to="/catalog"
            className={function (props) {
              return props.isActive ? "nav__link nav__link--active" : "nav__link";
            }}
          >
            Catalog
          </NavLink>
        </li>
        <li>
          <NavLink
            to="/cart"
            className={function (props) {
              return props.isActive ? "nav__link nav__link--active" : "nav__link";
            }}
          >
            Cart{cartCount > 0 ? " (" + cartCount + ")" : ""}
          </NavLink>
        </li>
      </ul>
    </nav>
  );
}

export default Navigation;
