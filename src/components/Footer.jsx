import React from "react";
import "./Footer.css";

function Footer() {
  return (
    <footer className="footer">
      <div className="footer__top">
        <div className="footer__brand">
          <p className="footer__brand-title">My Printers</p>
          <p className="footer__brand-text">
            Принтери для дому та офісу. Доставка по всій Україні.
          </p>
        </div>
        <div className="footer__logo-center" aria-label="Logo">
          <span className="footer__logo-box">LOGO</span>
        </div>
        <div className="footer__social">
          <a href="#fb" className="footer__social-link" aria-label="Facebook">f</a>
          <a href="#tw" className="footer__social-link" aria-label="Twitter">t</a>
          <a href="#in" className="footer__social-link" aria-label="LinkedIn">in</a>
          <a href="#gp" className="footer__social-link" aria-label="Google">g</a>
        </div>
      </div>
      <div className="footer__bottom">
        <p>2026 IoT · All rights reserved · My Printers</p>
      </div>
    </footer>
  );
}

export default Footer;
