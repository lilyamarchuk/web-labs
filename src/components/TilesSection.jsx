import React from "react";
import { Link } from "react-router-dom";
import Tile from "./Tile";
import PrimaryButton from "./PrimaryButton";
import "./TilesSection.css";

const TILES = [
  {
    title: "Лазерні принтери",
    text: "Швидкий друк документів для офісу. До 40 сторінок за хвилину.",
    image: "/images/hp-laserjet.svg",
    id: 1,
  },
  {
    title: "Струменеві моделі",
    text: "Якісний кольоровий друк фото та навчальних матеріалів вдома.",
    image: "/images/canon-pixma.svg",
    id: 2,
  },
  {
    title: "Економні рішення",
    text: "Моделі з низькою вартістю відбитка та простою заміною картриджів.",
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
            <Link key={item.title} to={"/item/" + item.id} className="tiles__link">
              <Tile
                title={item.title}
                text={item.text}
                image={item.image}
              />
            </Link>
          );
        })}
      </div>
      <div className="tiles__action">
        <Link to="/catalog">
          <PrimaryButton>До каталогу</PrimaryButton>
        </Link>
      </div>
    </section>
  );
}

export default TilesSection;
