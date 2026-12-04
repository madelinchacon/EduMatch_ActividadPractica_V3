import { useState } from "react";
import { Link, useNavigate } from "react-router";
import Logo from "../components/Logo";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const navigate = useNavigate();

  function handleSubmit(e) {
    e.preventDefault();
    setError("");
    if (email.trim() === "" || password.trim() === "") {
      setError("Todos los campos son obligatorios.");
      return;
    }
    if (!email.includes("@")) {
      setError("El correo electrónico debe incluir el símbolo @.");
      return;
    }
    // Credenciales ficticias para la práctica. No son autenticación real.
    if (email.trim() !== "admin@cbtis.mx" || password !== "1234") {
      setError("Correo o contraseña incorrectos.");
      return;
    }
    navigate("/dashboard");
  }

  return (
    <div className="login-page">
      <div className="login-art">
        <div className="art-orb orb-one" />
        <div className="art-orb orb-two" />
        <div className="art-grid" />
        <div className="art-copy">
          <Logo light />
          <p className="eyebrow">EduMatch · Aprendizaje colaborativo</p>
          <h1>Conecta tus metas con nuevas oportunidades.</h1>
          <p>Una comunidad para aprender, compartir y avanzar juntos.</p>
        </div>
      </div>
      <main className="login-card">
        <div className="login-heading">
          <div className="mobile-login-logo"><Logo /></div>
          <p className="eyebrow">EduMatch</p>
          <h2>Inicia sesión</h2>
          <p>Accede a tu comunidad de aprendizaje.</p>
        </div>
        <form onSubmit={handleSubmit} noValidate>
          <label htmlFor="email">Correo electrónico
            <input id="email" type="email" autoComplete="username" placeholder="tu@correo.com" value={email} onChange={(e) => setEmail(e.target.value)} aria-required="true" />
          </label>
          <label htmlFor="password">Contraseña
            <input id="password" type="password" autoComplete="current-password" placeholder="••••••••" value={password} onChange={(e) => setPassword(e.target.value)} aria-required="true" />
          </label>
          {error && <p className="form-error" role="alert">{error}</p>}
          <button className="primary-button" type="submit">Iniciar sesión <span>→</span></button>
        </form>
        <div className="demo-hint">
          <strong>Acceso de práctica</strong>
          <span>Correo: admin@cbtis.mx · Contraseña: 1234</span>
          <span>Credenciales ficticias. No se guardan ni se envían a un servidor.</span>
        </div>
        <Link className="return-link" to="/">← Volver al inicio</Link>
      </main>
    </div>
  );
}