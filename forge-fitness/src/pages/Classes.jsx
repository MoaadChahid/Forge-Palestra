import React, { useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { classes, days, categories } from "../data";

export default function Classes() {
  const [params, setParams] = useSearchParams();
  const [day, setDay] = useState(0);
  const selected = categories.includes(params.get("categoria"))
    ? params.get("categoria")
    : "Tutti";

  // filter() seleziona solo le lezioni del giorno e della categoria scelti.
  const filtered = classes.filter(
    (course) =>
      course.day === day &&
      (selected === "Tutti" || course.category === selected),
  );

  return (
    <section className="container section inner-page">
      <div className="page-heading">
        <p className="eyebrow">PROGRAMMA SETTIMANALE</p>
        <h1>Corsi di gruppo.</h1>
        <p>
          Scegli la tua attività e consulta il calendario dimostrativo del club.
        </p>
      </div>
      <div className="filters" aria-label="Categorie dei corsi">
        {categories.map((category) => (
          <button
            key={category}
            className={selected === category ? "filter active" : "filter"}
            aria-pressed={selected === category}
            onClick={() =>
              setParams(category === "Tutti" ? {} : { categoria: category })
            }
          >
            {category}
          </button>
        ))}
      </div>
      <div className="days" aria-label="Giorno della settimana">
        {days.map((name, index) => (
          <button
            key={name}
            onClick={() => setDay(index)}
            className={day === index ? "day active" : "day"}
            aria-pressed={day === index}
          >
            {name}
          </button>
        ))}
      </div>
      <div className="schedule-heading">
        <h2>{days[day]}</h2>
        <span aria-live="polite">
          {filtered.length} {filtered.length === 1 ? "corso" : "corsi"}
        </span>
      </div>
      <div className="schedule">
        {filtered.length ? (
          filtered.map((course) => (
            <article className="course-row" key={course.id}>
              <div className="course-time">
                {course.time}
                <small>{course.minutes} min</small>
              </div>
              <div className="course-title">
                <span className="course-category">{course.category}</span>
                <h3>{course.title}</h3>
                <p>{course.level}</p>
              </div>
              <Link
                className="btn secondary-btn"
                to={"/prova?corso=" + course.id}
              >
                Prova il corso
              </Link>
            </article>
          ))
        ) : (
          <div className="empty">
            <h3>Nessun corso in programma</h3>
            <p>Seleziona un altro giorno o una categoria diversa.</p>
            <button className="btn secondary-btn" onClick={() => setParams({})}>
              Mostra tutti i corsi
            </button>
          </div>
        )}
      </div>
      <p className="note">
        Orari, livelli e disponibilità sono esempi dimostrativi, non un
        calendario reale.
      </p>
    </section>
  );
}
