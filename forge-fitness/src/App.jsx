import React from "react";
import { Link, Route, Routes, useLocation } from "react-router-dom";
import Layout from "./components/Layout";
import Home from "./pages/Home";
import Classes from "./pages/Classes";
import Memberships from "./pages/Memberships";
import Contact from "./pages/Contact";
import Trial from "./pages/Trial";

export default function App() {
  const { search } = useLocation();
  return (
    <Layout>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/corsi" element={<Classes />} />
        <Route path="/abbonamenti" element={<Memberships />} />
        <Route path="/contatti" element={<Contact />} />
        <Route path="/prova" element={<Trial key={search} />} />
        <Route
          path="*"
          element={
            <section className="container section">
              <h1>Pagina non trovata.</h1>
              <Link className="btn" to="/">
                Torna alla home
              </Link>
            </section>
          }
        />
      </Routes>
    </Layout>
  );
}
