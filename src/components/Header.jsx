import React from "react";
import { Link } from "react-router-dom";
import Navigation from "./Navigation";
import "./Header.css";

function Header() {
  return (
    <header className="header">
      <div className="header__inner">
        <Link to="/" className="header__logo">
          <span className="header__logo-box">P</span>
          <span className="header__logo-text">My Printers</span>
        </Link>
        <Navigation />
      </div>
    </header>
  );
}

export default Header;
