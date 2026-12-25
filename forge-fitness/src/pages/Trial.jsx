import React, { useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { classes, days, memberships } from "../data";

export default function Trial() {
  const [params] = useSearchParams();
  const course = classes.find(
    (item) => String(item.id) === params.get("corso"),
  );
  const plan = memberships.find((item) => item.id === params.get("piano"));
  const period = params.get("periodo") === "annuale" ? "annuale" : "mensile";
  const initialInterest = course
    ? course.title + " · " + days[course.day] + " " + course.time
    : plan
      ? plan.name + " · " + period
      : "Visita del club";
  const [interest, setInterest] = useState(initialInterest);
  const [date, setDate] = useState("");
  const [time, setTime] = useState("");
  const [done, setDone] = useState(false);
  const today = new Date();
  const minDate = new Date(today.getTime() - today.getTimezoneOffset() * 60000)
    .toISOString()
    .slice(0, 10);
  const options = [
    ...new Set([
      initialInterest,
      "Visita del club",
      "Sala pesi",
      "Corsi di gruppo",
      "Abbonamenti",
    ]),
  ];

  return (
    <section className="container section trial-grid inner-page">
      <div className="page-heading">
        <p className="eyebrow">PROVA IL CLUB</p>
        <h1>
          Il primo
          <br />
          passo.
        </h1>
        <p>
          Organizza una visita dimostrativa al club. Nessun dato personale
          necessario.
        </p>
        <div
          className="trial-photo"
          role="img"
          aria-label="Area pesi della palestra"
        ></div>
      </div>
      <div className="form-panel">
        {done ? (
          <>
            <p className="eyebrow">RIEPILOGO</p>
            <h2>La tua richiesta</h2>
            <dl>
              <div>
                <dt>Interesse</dt>
                <dd>{interest}</dd>
              </div>
              <div>
                <dt>Data visita</dt>
                <dd>{date.split("-").reverse().join("/")}</dd>
              </div>
              <div>
                <dt>Orario</dt>
                <dd>{time}</dd>
              </div>
            </dl>
            <p className="notice">
              È solo una simulazione: nessun appuntamento o corso è stato
              prenotato, nessun dato è stato inviato.
            </p>
            <button className="btn full" onClick={() => setDone(false)}>
              Modifica richiesta
            </button>
            <Link className="text-link return-link" to="/">
              Torna alla home
            </Link>
          </>
        ) : (
          <>
            <h2>Organizza una visita</h2>
            <form
              onSubmit={(event) => {
                event.preventDefault();
                setDone(true);
              }}
            >
              <label>
                Mi interessa
                <select
                  value={interest}
                  onChange={(event) => setInterest(event.target.value)}
                >
                  {options.map((option) => (
                    <option key={option}>{option}</option>
                  ))}
                </select>
              </label>
              <label>
                Giorno della visita
                <input
                  type="date"
                  min={minDate}
                  required
                  value={date}
                  onChange={(event) => setDate(event.target.value)}
                />
              </label>
              <label>
                Orario della visita
                <select
                  required
                  value={time}
                  onChange={(event) => setTime(event.target.value)}
                >
                  <option value="">Scegli un orario</option>
                  {[
                    "09:00",
                    "10:00",
                    "12:00",
                    "15:00",
                    "17:00",
                    "18:00",
                    "19:00",
                  ].map((hour) => (
                    <option key={hour}>{hour}</option>
                  ))}
                </select>
              </label>
              <button className="btn full" type="submit">
                Verifica il riepilogo
              </button>
              <p className="note">
                Modulo demo. Non viene effettuata alcuna prenotazione reale.
              </p>
            </form>
          </>
        )}
      </div>
    </section>
  );
}
