import React from "react";
import "./Tile.css";

function Tile({ title, text, image }) {
  return (
    <article className="tile">
      <div className="tile__image" aria-hidden="true">
        <img className="tile__img" src={image} alt={title} />
      </div>
      <h3 className="tile__title">{title}</h3>
      <p className="tile__text">{text}</p>
    </article>
  );
}

export default Tile;
