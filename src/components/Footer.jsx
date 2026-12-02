import React from "react";
import "./Footer.css";

function Footer() {
  return (
    <footer className="footer">
      <div className="footer__top">
        <div className="footer__brand">
          <p className="footer__brand-title">My Printers</p>
          <p className="footer__brand-text">
            Printers for home and office. Delivery available nationwide.
          </p>
        </div>
        <div className="footer__logo-center">
          <span className="footer__logo-box">P</span>
        </div>
        <div className="footer__social">
          <a href="#fb" className="footer__social-link">FB</a>
          <a href="#tw" className="footer__social-link">TW</a>
          <a href="#in" className="footer__social-link">IN</a>
        </div>
      </div>
      <div className="footer__bottom">
        <p>2026 My Printers. All rights reserved.</p>
      </div>
    </footer>
  );
}

export default Footer;
