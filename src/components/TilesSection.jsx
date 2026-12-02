import React from "react";
import { Link } from "react-router-dom";
import Tile from "./Tile";
import "./TilesSection.css";

const TILES = [
  {
    title: "Laser printers",
    text: "Fast document printing for the office. Up to 40 pages per minute.",
    image: "/images/hp-laserjet.svg",
    id: 1,
  },
  {
    title: "Inkjet models",
    text: "Quality color printing for photos and study materials at home.",
    image: "/images/canon-pixma.svg",
    id: 2,
  },
  {
    title: "Budget options",
    text: "Models with a low cost per page and simple cartridge replacement.",
    image: "/images/epson-ecotank.svg",
    id: 3,
  },
];

function TilesSection() {
  return (
    <section className="tiles">
      <div className="tiles__grid">
        {TILES.map(function (item) {
          return (
            <Link
              key={item.title}
              to={"/item/" + item.id}
              className="tiles__link"
            >
              <Tile
                title={item.title}
                text={item.text}
                image={item.image}
              />
            </Link>
          );
        })}
      </div>
    </section>
  );
}

export default TilesSection;
