
import { useState } from "react";

export default function FormularDestinatie({ onAdd }) {
  const [oras, setOras] = useState("");
  const [tara, setTara] = useState("");
  const [zile, setZile] = useState("");

  function handleSubmit(event) {
    event.preventDefault();

    if (!oras.trim() || !tara.trim() || !zile || Number(zile) < 1) {
      return;
    }

    const destinatieNoua = {
      id: crypto.randomUUID(),
      oras: oras.trim(),
      tara: tara.trim(),
      zile: Number(zile),
      vizitat: false
    };

    onAdd(destinatieNoua);

    setOras("");
    setTara("");
    setZile("");
  }

  return (
    <form className="formular" onSubmit={handleSubmit}>
      <input
        type="text"
        placeholder="Oraș"
        value={oras}
        onChange={(e) => setOras(e.target.value)}
        required
      />

      <input
        type="text"
        placeholder="Țară"
        value={tara}
        onChange={(e) => setTara(e.target.value)}
        required
      />

      <input
        type="number"
        placeholder="Zile"
        min="1"
        step="1"
        value={zile}
        onChange={(e) => setZile(e.target.value)}
        required
      />

      <button type="submit">Adaugă destinație</button>
    </form>
  );
}
