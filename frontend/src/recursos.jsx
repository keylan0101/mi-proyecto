import React from 'react';
import './recursos.css';

const Recursos = () => {
  const cerrarSesion = () => {
    localStorage.clear();
    window.location.href = '/';
  };

  return (
    <div className="main-container">
      <nav className="navbar">
        <div className="logo">MindEase</div>
        <ul className="nav-links">
          <li><a href="/principal">Inicio</a></li>
          <li><a href="/recursos">Recursos</a></li>
          <li><a href="/Contacto">Contacto</a></li>
        </ul>
        <button className="login-button" onClick={cerrarSesion}>Cerrar sesión</button>
      </nav>

      <header className="hero-section">
        <h1>Videos para aliviar la ansiedad</h1>
        <p className="subtext">Meditaciones guiadas y técnicas de respiración para calmar la mente.</p>
      </header>

      <section className="info-section">
        {/* Video 1 */}
        <div className="info-box">
          <h2>Meditación guiada 10 min para la ansiedad</h2>
          <iframe width="100%" height="315"
            src="https://www.youtube.com/embed/b71N-0y7LUw"
            title="Meditación guiada 10 minutos"
            frameBorder="0" allowFullScreen></iframe>
        </div>
        {/* Video 2 */}
        <div className="info-box">
          <h2>Meditación mindfulness 10 minutos en español</h2>
          <iframe width="100%" height="315"
            src="https://www.youtube.com/embed/Oj8OFmtSoK8"
            title="Mindfulness 10 minutos"
            frameBorder="0" allowFullScreen></iframe>
        </div>
        {/* Video 3 */}
        <div className="info-box">
          <h2>Meditación guiada MINDFULNESS de 10 minutos</h2>
          <iframe width="100%" height="315"
            src="https://www.youtube.com/embed/9-IOMXpv7Ys"
            title="Meditación guiada 2022"
            frameBorder="0" allowFullScreen></iframe>
        </div>
        {/* Video 4 */}
        <div className="info-box">
          <h2>Meditación para controlar la ansiedad rápidamente</h2>
          <iframe width="100%" height="315"
            src="https://www.youtube.com/embed/-OQWTMrPTPE"
            title="Reducir ansiedad rápidamente"
            frameBorder="0" allowFullScreen></iframe>
        </div>
        {/* Video 5 */}
        <div className="info-box">
          <h2>Meditación para momentos difíciles</h2>
          <iframe width="100%" height="315"
            src="https://www.youtube.com/embed/pDigD65kLpE"
            title="Calmar la mente en momentos difíciles"
            frameBorder="0" allowFullScreen></iframe>
        </div>
        {/* Video 6 */}
        <div className="info-box">
          <h2>Relajación guiada para la ansiedad (15 min)</h2>
          <iframe width="100%" height="315"
            src="https://www.youtube.com/embed/8bh1xO4_a1M"
            title="Relajación guiada ansiedad"
            frameBorder="0" allowFullScreen></iframe>
        </div>
      </section>

      <footer className="footer">
        <p>© 2025 MindEase. Todos los derechos reservados.</p>
      </footer>
    </div>
  );
};

export default Recursos;
