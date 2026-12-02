import React from "react";
import "./PrimaryButton.css";

function PrimaryButton({ children }) {
  return (
    <button type="button" className="primary-btn">
      {children}
    </button>
  );
}

export default PrimaryButton;
