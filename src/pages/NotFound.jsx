import { Link } from "react-router";
import Logo from "../components/Logo";

export default function NotFound() {
  return <main className="not-found"><Logo /><p className="eyebrow">Error 404</p><h1>404</h1><h2>Esta página no existe.</h2><p>Puede que la dirección sea incorrecta o que la página ya no esté disponible.</p><Link className="public-button" to="/">← Volver a la Landing Page</Link></main>;
}