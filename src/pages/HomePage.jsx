import React, { useState, useEffect } from "react";
import { getProducts } from "../api/productsApi";
import Hero from "../components/Hero";
import TilesSection from "../components/TilesSection";
import ProductCard from "../components/ProductCard";
import PrimaryButton from "../components/PrimaryButton";
import Loader from "../components/Loader";
import "./HomePage.css";

function HomePage() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showMore, setShowMore] = useState(false);
  const [error, setError] = useState("");

  useEffect(function () {
    getProducts()
      .then(function (response) {
        setProducts(response.data);
        setLoading(false);
      })
      .catch(function () {
        setError(
          "Failed to load products. Start the server: cd server && npm start"
        );
        setLoading(false);
      });
  }, []);

  var visibleProducts = showMore ? products : products.slice(0, 3);

  return (
    <>
      <Hero />
      <TilesSection />

      <section className="home-products">
        <h2 className="home-products__title">Featured products</h2>

        {loading && <Loader />}

        {!loading && error && <p className="home-products__error">{error}</p>}

        {!loading && !error && products.length > 0 && (
          <>
            <div className="home-products__grid">
              {visibleProducts.map(function (product) {
                return <ProductCard key={product.id} product={product} />;
              })}
            </div>

            {!showMore && products.length > 3 && (
              <div className="home-products__action">
                <PrimaryButton
                  onClick={function () {
                    setShowMore(true);
                  }}
                >
                  View more
                </PrimaryButton>
              </div>
            )}
          </>
        )}
      </section>

      <section className="home-extra">
        <h2 className="home-extra__title">Why choose us</h2>
        <div className="home-extra__grid">
          <article className="home-extra__card">
            <h3>Fast delivery</h3>
            <p>
              We deliver printers across the country within 1–3 business days.
            </p>
          </article>
          <article className="home-extra__card">
            <h3>Warranty and support</h3>
            <p>
              Official manufacturer warranty. Help with setup and maintenance.
            </p>
          </article>
          <article className="home-extra__card">
            <h3>Fair prices</h3>
            <p>No hidden fees. Current deals on popular models.</p>
          </article>
        </div>
      </section>
    </>
  );
}

export default HomePage;
