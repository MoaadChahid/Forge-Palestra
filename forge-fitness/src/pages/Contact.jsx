import React from "react";
import { Link } from "react-router-dom";

export default function Contact() {
  return (
    <section className="container section inner-page">
      <div className="page-heading">
        <p className="eyebrow">CONTATTI</p>
        <h1>Vieni a conoscerci.</h1>
        <p>Scopri gli orari e organizza una visita dimostrativa.</p>
      </div>
      <div className="contact-grid">
        <div className="contact-info">
          <h2>Orari del club</h2>
          <div className="hours">
            <span>Lunedì – Venerdì</span>
            <strong>06:00 – 23:00</strong>
          </div>
          <div className="hours">
            <span>Sabato</span>
            <strong>08:00 – 20:00</strong>
          </div>
          <div className="hours">
            <span>Domenica</span>
            <strong>09:00 – 18:00</strong>
          </div>
          <h3>Dove siamo</h3>
          <p>Brescia, Italia · sede dimostrativa</p>
          <a
            className="text-link"
            target="_blank"
            rel="noreferrer"
            href="https://www.google.com/maps/search/palestre+Brescia/"
          >
            Esplora la zona su Maps
          </a>
          <Link className="btn contact-cta" to="/prova">
            Prenota una prova
          </Link>
        </div>
        <div
          className="contact-photo"
          role="img"
          aria-label="Sala pesi del club"
        ></div>
      </div>
      <p className="note">
        FORGE è un progetto di portfolio, non un'attività commerciale reale.
      </p>
    </section>
  );
}
