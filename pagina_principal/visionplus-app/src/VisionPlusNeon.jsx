import React, { useState } from "react";
import "./css/VisionPlusNeon.css"

export default function VisionPlusNeon() {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState("");

  function handleSubmit(e) {
    e.preventDefault();
    setStatus(`Gracias, revisa tu bandeja: ${email}`);
  }

  function handlePlans() {
    setStatus("Planes disponibles: Básico, Estándar y Premium");
  }

  return (
    <div className="container">
      <header className="header" aria-label="Cabecera">
        {/* Aquí es donde se aplica el estilo del logo grande (.brand) */}
        <div className="brand">VisionPlus</div>
        <nav className="nav" aria-label="acciones">
          <a href="#login" onClick={(e)=>e.preventDefault()} aria-label="Iniciar sesión">🔒 Iniciar Sesión</a>
        </nav>
      </header>

      <main className="hero">
        {/* Este es el recuadro centrado y grande (.hero-inner) */}
        <div className="hero-inner">
          <section className="copy">
            {/* Aquí se aplica el estilo neón opaco al h1 */}
            <h1>
              Disfruta tus <span className="hl">películas</span> favoritas sin <span className="hl">límites</span>
            </h1>
            <p className="sub">Todo el cine, series y documentales en un solo lugar.</p>

            <form className="form" onSubmit={handleSubmit} aria-label="Registro de correo">
              <label className="sr-only" htmlFor="email">Correo electrónico</label>
              <input
                id="email"
                name="email"
                type="email"
                className="input"
                placeholder="Ingresa tu correo electrónico"
                value={email}
                onChange={(e)=>setEmail(e.target.value)}
                required
                autoComplete="email"
              />
              <button className="btn btn-primary" type="submit">Empezar ahora</button>
              <button className="btn btn-ghost" type="button" onClick={handlePlans}>Ver planes</button>
            </form>

            <p className="note">Planes exclusivos para ti desde $99.</p>
            {status && <p role="status" aria-live="polite" className="status">{status}</p>}
          </section>
        </div>

        <div className="spacer" />
      </main>
    </div>
  );
}