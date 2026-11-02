export default function DestinatieCard({ destinatie, onToggle, onDelete }) {
  const { id, oras, tara, zile, vizitat } = destinatie;

  return (
    <article className={`card ${vizitat ? "vizitat" : ""}`}>
      <div className="card-top">
        <span className="pin">📍</span>
        <span className="stamp">TRAVEL DIARY</span>
      </div>

      <h3>{oras}</h3>

      <p className="tara">✧ {tara}</p>
      <p className="zile">☁ {zile} zile de aventură</p>

      <div className="card-decoration">✈ · · · · · · ✧</div>

      <button type="button" onClick={() => onToggle(id)}>
        {vizitat ? "✓ Vizitat" : "♡ Marchează vizitat"}
      </button>

      <button
        type="button"
        className="btn-delete"
        onClick={() => onDelete(id)}
      >
        Șterge
      </button>
    </article>
  );
}