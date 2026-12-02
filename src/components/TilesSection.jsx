import React from "react";
import Tile from "./Tile";
import PrimaryButton from "./PrimaryButton";
import "./TilesSection.css";

const TILES = [
  {
    title: "Лазерні принтери",
    text: "Швидкий друк документів для офісу. До 40 сторінок за хвилину.",
    image: "/images/hp-laserjet.svg",
  },
  {
    title: "Струменеві моделі",
    text: "Якісний кольоровий друк фото та навчальних матеріалів вдома.",
    image: "/images/canon-pixma.svg",
  },
  {
    title: "Економні рішення",
    text: "Моделі з низькою вартістю відбитка та простою заміною картриджів.",
    image: "/images/epson-ecotank.svg",
  },
];

function TilesSection() {
  return (
    <section className="tiles">
      <div className="tiles__grid">
        {TILES.map(function (item) {
          return (
            <Tile
              key={item.title}
              title={item.title}
              text={item.text}
              image={item.image}
            />
          );
        })}
      </div>
      <div className="tiles__action">
        <PrimaryButton>View more</PrimaryButton>
      </div>
    </section>
  );
}

export default TilesSection;
