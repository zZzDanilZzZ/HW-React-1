import "./Content.css";
import React from "react";
import fitnessJump from "./fitness-jump.svg";
import whatsapp from "./whatsapp 1.svg";

export default function Content() {
  return (
    <section className="content">
      <div className="content__text">
        <h1 className="content__title">
          workouts made <br />
          <span className="content__title-highlight">exclusive</span> for you!
        </h1>

        <p className="content__subtitle">
          We create <span className="content__subtitle-bold">exclusive and unique workouts</span> for you. <br />
          Invest in your body and <span className="content__subtitle-bold">get much more performance</span> <br />
          and quality of life.
        </p>

        <button className="content__button">
          <img className="content__button-icon" src={whatsapp} alt="" />
          Start Now
        </button>
      </div>

      <div className="content__image-wrapper">
        <img className="content__image" src={fitnessJump} alt="" />
      </div>
    </section>
  );
}
