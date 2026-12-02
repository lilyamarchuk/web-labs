import React from "react";
import Navigation from "./Navigation";
import "./Header.css";

function Header() {
  return (
    <header className="header">
      <div className="header__inner">
        <div className="header__logo" aria-label="Logo">
          <span className="header__logo-box">LOGO</span>
        </div>
        <Navigation />
      </div>
    </header>
  );
}

export default Header;
