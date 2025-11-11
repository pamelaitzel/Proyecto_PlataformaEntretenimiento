// src/components/VisionPlusLogin.jsx
import React from "react";
import "./VisionPlusLogin.css";

export default function VisionPlusLogin({ backgroundUrl = "fondo.jpg" }) {
  const handleSubmit = (e) => {
    e.preventDefault();
    const data = Object.fromEntries(new FormData(e.target));
    console.log("Datos:", data);
  };

  return (
    <div>
      <header className="header" aria-label="Cabecera">
        <div className="brand">VISIONPLUS</div>
      </header>

      <main
        className="hero"
        style={{ "--hero-image": `url('${backgroundUrl}')` }}
      >
        <div className="container card" role="region" aria-label="Tarjeta de inicio de sesión">
          <div className="title">
            <div className="icon" aria-hidden="true"></div>
            <h1><span className="hl">Iniciar sesión</span></h1>
          </div>

          <form className="form" onSubmit={handleSubmit}>
            <div className="field">
              <label className="label" htmlFor="email">Correo electrónico o usuario</label>
              <input className="input" id="email" name="email" type="email" placeholder="correo@ejemplo.com" required />
            </div>

            <div className="field">
              <label className="label" htmlFor="password">Contraseña</label>
              <input className="input" id="password" name="password" type="password" placeholder="••••••••" required />
            </div>

            <div className="actions">
              <button className="btn btn-primary" type="submit">Iniciar sesión</button>
              <a className="link" href="#">¿Olvidaste tu contraseña?</a>
            </div>

            <div className="bottom">
              <span className="muted">¿No tienes cuenta?</span>

              <label className="checkbox">
                <input type="checkbox" name="remember" />
                <span>Recordar sesión</span>
              </label>
            </div>
          </form>
        </div>
      </main>
    </div>
  );
}
