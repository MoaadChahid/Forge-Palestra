import React from "react";
import { Link } from "react-router-dom";
import Marquee from "../components/Marquee";

const areas = [
  {
    title: "Sala pesi",
    text: "Uno spazio dedicato alla forza, con attrezzature e pesi liberi.",
    photo: "strength",
    category: "Forza",
  },
  {
    title: "Area cardio",
    text: "Allenati al tuo ritmo o scopri i nostri corsi di gruppo.",
    photo: "cycling",
    category: "Cardio",
  },
  {
    title: "Studio mobility",
    text: "Uno spazio per movimento consapevole, mobilità e recupero.",
    photo: "mobility",
    category: "Mobilità",
  },
];

export default function Home() {
  return (
    <>
      <section className="hero">
        <div
          className="hero-image"
          role="img"
          aria-label="Atleta in una palestra contemporanea"
        ></div>
        <div className="container hero-content">
          <p className="eyebrow">
            <span></span> FORGE FITNESS CLUB
          </p>
          <h1>
            Diventa la
            <br />
            tua prossima
            <br />
            <em>versione.</em>
          </h1>
          <p className="hero-copy">
            Un club dove il movimento, la costanza e le persone fanno la
            differenza. Allenati a modo tuo.
          </p>
          <div className="hero-actions">
            <Link className="btn" to="/prova">
              Prenota una prova
            </Link>
            <Link className="btn secondary-btn" to="/abbonamenti">
              Scopri gli abbonamenti
            </Link>
          </div>
        </div>
        <div className="container hero-footer">
          <span>FORZA · CARDIO · MOBILITÀ</span>
          <span>CONCEPT FITNESS / BRESCIA</span>
        </div>
      </section>
      <section className="benefit-band">
        <div className="container benefits">
          <div>
            <strong>7 giorni su 7</strong>
            <span>Accesso al club</span>
          </div>
          <div>
            <strong>06:00 – 23:00</strong>
            <span>Durante la settimana</span>
          </div>
          <div>
            <strong>3 aree</strong>
            <span>Forza, cardio, mobility</span>
          </div>
        </div>
      </section>
      <section className="container section">
        <div className="section-heading">
          <div>
            <p className="eyebrow">GLI SPAZI</p>
            <h2>Trova il tuo ritmo.</h2>
          </div>
          <p>
            Ogni spazio è pensato per un modo diverso di vivere il movimento.
          </p>
        </div>
        <div className="area-grid">
          {areas.map((area) => (
            <article className="area-card" key={area.title}>
              <div
                className={"area-image " + area.photo}
                role="img"
                aria-label={area.title}
              ></div>
              <div className="area-copy">
                <h3>{area.title}</h3>
                <p>{area.text}</p>
                <Link
                  className="text-link"
                  to={"/corsi?categoria=" + encodeURIComponent(area.category)}
                >
                  Scopri i corsi
                </Link>
              </div>
            </article>
          ))}
        </div>
      </section>
      <section className="cta-section">
        <Marquee />

        <section className="cta-section"></section>
        <div className="container cta-inner">
          <div>
            <p className="eyebrow">INIZIA DA QUI</p>
            <h2>
              La tua routine.
              <br />
              Le tue regole.
            </h2>
            <p>Scegli il piano adatto alle tue esigenze.</p>
          </div>
          <Link className="btn" to="/abbonamenti">
            Confronta gli abbonamenti
          </Link>
        </div>
      </section>
    </>
  );
}
