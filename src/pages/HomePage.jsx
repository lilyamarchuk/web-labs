import React, { useState } from "react";
import Hero from "../components/Hero";
import TilesSection from "../components/TilesSection";
import PrimaryButton from "../components/PrimaryButton";
import "./HomePage.css";

function HomePage() {
  const [showMore, setShowMore] = useState(false);

  function handleViewMore() {
    setShowMore(true);
  }


  return (
    <>
      <Hero />
      <TilesSection />
      <section className="home-extra">
        {!showMore && (
          <div className="home-extra__action">
            <PrimaryButton onClick={handleViewMore}>View more</PrimaryButton>
          </div>
        )}
        {showMore && (
          <div className="home-extra__content">
            <h2 className="home-extra__title">Чому обирають нас</h2>
            <div className="home-extra__grid">
              <article className="home-extra__card">
                <h3>Швидка доставка</h3>
                <p>
                  Доставляємо принтери по всій Україні протягом 1–3 робочих днів.
                </p>
              </article>
              <article className="home-extra__card">
                <h3>Гарантія та сервіс</h3>
                <p>
                  Офіційна гарантія від виробника. Допомога з налаштуванням.
                </p>
              </article>
              <article className="home-extra__card">
                <h3>Чесні ціни</h3>
                <p>
                  Без прихованих націнок. Актуальні акції на популярні моделі.
                </p>
              </article>
            </div>
          </div>
        )}
      </section>
    </>
  );
}

export default HomePage;
