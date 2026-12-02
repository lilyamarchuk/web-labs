import React from "react";
import "./Hero.css";

function Hero() {
  return (
    <section className="hero" id="home">
      <div className="hero__image" aria-hidden="true">
        <img
          className="hero__img"
          src="/images/hero-printer.jpg"
          alt="Принтер"
        />
      </div>
      <div className="hero__content">
        <h1 className="hero__heading">Принтери для дому та офісу</h1>
        <p className="hero__text">
          Обирай лазерні та струменеві моделі з різною швидкістю друку.
          Доставка по Україні, перевірені бренди та зрозумілі ціни в гривнях.
        </p>
      </div>
    </section>
  );
}

export default Hero;
