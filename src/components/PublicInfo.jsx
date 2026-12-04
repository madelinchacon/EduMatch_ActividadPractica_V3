import { Link } from "react-router";
import Logo from "./Logo";

export default function PublicInfo({ eyebrow, title, intro, sections }) {
  return <div className="public-shell">
    <header className="public-header"><Link to="/" className="public-brand"><Logo /><strong>Edu<span>Match</span></strong></Link><Link className="public-outline" to="/">Inicio</Link></header>
    <main className="public-info info-page">
      <p className="eyebrow">{eyebrow}</p><h1>{title}</h1><p className="info-intro">{intro}</p>
      <div className="info-list">{sections.map(([heading, description], i) => <article key={heading}><b>{String(i + 1).padStart(2, "0")}</b><div><h3>{heading}</h3><p>{description}</p></div></article>)}</div>
      <Link className="return-link" to="/">← Volver al inicio</Link>
    </main>
    <footer className="public-footer"><span>© 2026 EduMatch · Proyecto escolar</span><div><Link to="/terminos">Términos</Link><Link to="/condiciones">Condiciones</Link></div></footer>
  </div>;
}
