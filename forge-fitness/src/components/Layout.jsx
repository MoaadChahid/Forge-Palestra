import React, { useEffect, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";

export function Brand() {
  return (
    <Link to="/" className="brand" aria-label="Forge Fitness, homepage">
      <span className="brand-icon" aria-hidden="true">
        <i></i>
        <i></i>
        <i></i>
      </span>
      <span>
        FORGE<span className="brand-small">FITNESS CLUB</span>
      </span>
    </Link>
  );
}

export default function Layout({ children }) {
  const [open, setOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
    setOpen(false);
  }, [location.pathname]);

  return (
    <>
      <header className="header">
        <div className="nav-container">
          <Brand />
          <button
            className="menu-toggle"
            onClick={() => setOpen(!open)}
            aria-expanded={open}
            aria-label="Menu di navigazione"
          >
            {open ? "Chiudi ×" : "Menu ☰"}
          </button>
          <nav
            className={open ? "nav-links open" : "nav-links"}
            aria-label="Navigazione principale"
          >
            {[
              ["/", "Home"],
              ["/corsi", "Corsi"],
              ["/abbonamenti", "Abbonamenti"],
              ["/contatti", "Contatti"],
            ].map(([path, label]) => (
              <NavLink
                key={path}
                to={path}
                end={path === "/"}
                onClick={() => setOpen(false)}
              >
                {label}
              </NavLink>
            ))}
            <Link
              className="btn mobile-cta"
              to="/prova"
              onClick={() => setOpen(false)}
            >
              Prova il club
            </Link>
          </nav>
          <Link className="btn desktop-cta" to="/prova">
            Prova il club
          </Link>
        </div>
      </header>
      <main>{children}</main>
      <footer>
        <div className="container footer-inner">
          <div>
            <Brand />
            <p>
              FORGE Fitness Club è un progetto dimostrativo.
              <br />
              Non rappresenta una palestra reale.
            </p>
          </div>
          <nav aria-label="Link del footer">
            <Link to="/corsi">Corsi</Link>
            <Link to="/abbonamenti">Abbonamenti</Link>
            <Link to="/contatti">Contatti</Link>
            <Link to="/prova">Prova il club</Link>
          </nav>
          <div>
            <strong>Brescia, Italia</strong>
            <p>© 2026 FORGE · Demo portfolio</p>
          </div>
        </div>
      </footer>
    </>
  );
}
