import React from "react";
import "./Hero.css";

function Hero() {
  return (
    <section className="hero">
      <div className="hero__image">
        <img
          className="hero__img"
          src="/images/hp-laserjet.svg"
          alt="Printer"
        />
      </div>
      <div className="hero__content">
        <h1 className="hero__heading">Printers for home and office</h1>
        <p className="hero__text">
          Choose laser and inkjet models with different print speeds.
          Delivery available, trusted brands, and clear prices.
        </p>
      </div>
    </section>
  );
}

export default Hero;
