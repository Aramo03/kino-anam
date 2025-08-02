import { filmsArray } from "./../films";
import "./slider.css";

export default function Slider3d() {
  return (
    <section id="banner">
      <div id="slider" style={{ "--quantity": 18 }}>
        {filmsArray.map((film) => (
          <div
            id="item"
            style={{ "--position": film.id }} 
            key={film.id}n 
            className={film.class}
          >
            <img src={film.preview} alt="" />
          </div>
        ))}
      </div>
    </section>
  );
}
