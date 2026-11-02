
import { useState } from "react";

import { destinatii as destinatiiInitiale } from "./data/destinatii.js";

import {
  getNevizitate,
  totalZile,
  marcheazaVizitat,
  adaugaDestinatie,
  stergeDestinatie
} from "./utils/destinatii.js";

import ListaDestinatii from "./components/ListaDestinatii.jsx";
import Rezumat from "./components/Rezumat.jsx";
import FormularDestinatie from "./components/FormularDEstinatie.jsx";

import "./App.css";

export default function App() {
  const [destinatii, setDestinatii] = useState(destinatiiInitiale);

  function handleToggle(id) {
    setDestinatii((curent) =>
      marcheazaVizitat(curent, id)
    );
  }

  function handleAdd(destinatieNoua) {
    setDestinatii((curent) =>
      adaugaDestinatie(curent, destinatieNoua)
    );
  }

  function handleDelete(id) {
    setDestinatii((curent) =>
      stergeDestinatie(curent, id)
    );
  }

  const nevizitate = getNevizitate(destinatii);
  const zileDeVizitat = totalZile(nevizitate);

  return (
    <main>
      {/* Elemente decorative */}
      <div className="decor-plane">✈</div>
      <div className="decor-star star-one">✧</div>
      <div className="decor-star star-two">✦</div>

      {/* Titlu */}
      <h1>City Explorer</h1>

      <p className="subtitle">
        THE ART OF DISCOVERING THE WORLD
      </p>

      <p className="intro">
        ✈ Collect moments, not things.
      </p>

      {/* Rezumatul destinațiilor */}
      <Rezumat
        total={destinatii.length}
        nevizitate={nevizitate.length}
        zile={zileDeVizitat}
      />

      {/* Formular pentru adăugarea destinațiilor */}
      <FormularDestinatie onAdd={handleAdd} />

      {/* Lista destinațiilor */}
      <ListaDestinatii
        destinatii={destinatii}
        onToggle={handleToggle}
        onDelete={handleDelete}
      />
    </main>
  );
}
