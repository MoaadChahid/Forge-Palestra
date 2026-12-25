import React, { useState } from "react";
import { Link } from "react-router-dom";
import { memberships } from "../data";

export default function Memberships() {
  const [annual, setAnnual] = useState(false);
  return (
    <section className="container section inner-page">
      <div className="page-heading">
        <p className="eyebrow">ABBONAMENTI</p>
        <h1>
          Il tuo piano.
          <br />
          Il tuo percorso.
        </h1>
        <p>
          Confronta le formule di accesso del club. Nessun acquisto verrà
          richiesto.
        </p>
      </div>
      <div className="billing-toggle" aria-label="Tipo di abbonamento">
        <button
          aria-pressed={!annual}
          className={!annual ? "active" : ""}
          onClick={() => setAnnual(false)}
        >
          Mensile
        </button>
        <button
          aria-pressed={annual}
          className={annual ? "active" : ""}
          onClick={() => setAnnual(true)}
        >
          Annuale
        </button>
      </div>
      <div className="plan-grid">
        {memberships.map((plan) => {
          const price = annual ? plan.annual : plan.monthly;
          return (
            <article
              className={plan.id === "plus" ? "plan featured-plan" : "plan"}
              key={plan.id}
            >
              <h2>{plan.name}</h2>
              <div className="price">
                <strong>€{price}</strong>
                <span>/ mese</span>
              </div>
              <p className="billing-info">
                {annual
                  ? "€" +
                    price * 12 +
                    " totali all’anno · risparmi €" +
                    (plan.monthly - price) * 12
                  : "Fatturazione mensile"}
              </p>
              <ul>
                {plan.features.map((feature) => (
                  <li key={feature}>
                    <span aria-hidden="true">✓</span>
                    {feature}
                  </li>
                ))}
              </ul>
              <Link
                className={plan.id === "plus" ? "btn" : "btn secondary-btn"}
                to={
                  "/prova?piano=" +
                  plan.id +
                  "&periodo=" +
                  (annual ? "annuale" : "mensile")
                }
              >
                Scegli {plan.name}
              </Link>
            </article>
          );
        })}
      </div>
      <p className="note">
        Tariffe dimostrative. Non viene effettuato alcun pagamento o acquisto.
      </p>
    </section>
  );
}
