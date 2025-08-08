import React from 'react';
import './Contacto.css';
import Ana from './imagenes/ana.jpg'; // 
import Pao from './imagenes/pao.jpg'; // 
import Rey from './imagenes/rey.jpg'; // 

const Contacto = () => {
  const contactos = [
    {
      nombre: 'Carolina Blanco Vargas',
      descripcion: 'Ubicada en el segundo piso del edificio de la especialidad de mecánica de precisión.',
      email: 'Cblanco@cedesdonbosco.ed.cr',
      imagen: Ana // 
    },
    {
      nombre: 'Paola Quesada',
      descripcion: 'Ubicada en el edificio A.',
      email: 'Pquesada@cedesdonbosco.ed.cr',
      imagen: Pao
    },
    {
      nombre: 'Reynaldo Cardentey',
      descripcion: 'Ubicado en el edificio B.',
      email: 'Rquesada@cedesdonbosco.ed.cr',
      imagen: Rey
    }
  ];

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
          <li><a href="/contacto">Contacto</a></li>
        </ul>
        <button className="login-button" onClick={cerrarSesion}>Cerrar sesión</button>
      </nav>

      <h1 className="titulo-contacto">Contáctanos</h1>
      <div className="cuadros-contacto">
        {contactos.map((persona, index) => (
          <div className="contact-card" key={index}>
            <img src={persona.imagen} alt={persona.nombre} className="contact-img" />
            <h2>{persona.nombre}</h2>
            <p>{persona.descripcion}</p>
            <p><strong>Email:</strong> {persona.email}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Contacto;
