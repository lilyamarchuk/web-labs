import React, { createContext, useContext } from "react";
import PRODUCTS from "../data/products";

const ProductsContext = createContext(null);

function ProductsProvider({ children }) {
  return (
    <ProductsContext.Provider value={PRODUCTS}>
      {children}
    </ProductsContext.Provider>
  );
}

function useProducts() {
  const context = useContext(ProductsContext);
  if (context === null) {
    throw new Error("useProducts must be used within ProductsProvider");
  }
  return context;
}

export { ProductsProvider, useProducts };
