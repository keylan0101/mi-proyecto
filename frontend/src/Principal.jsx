import React, { useState, useEffect } from 'react';
import './Principal.css';
import axios from 'axios';

const Principal = () => {
  const [comentarios, setComentarios] = useState([]);
  const [nuevoComentario, setNuevoComentario] = useState('');
  const [mensaje, setMensaje] = useState('');
  const [usuario, setUsuario] = useState('');

  useEffect(() => {
    const usuarioGuardado = localStorage.getItem('usuario');
    if (usuarioGuardado) {
      setUsuario(usuarioGuardado);
    }
    obtenerComentarios();
  }, []);

  const obtenerComentarios = async () => {
    try {
      const res = await axios.get('http://localhost:5000/api/comentarios');
      setComentarios(res.data);
    } catch (err) {
      console.error('Error al obtener comentarios:', err);
    }
  };

  const handleComentarioSubmit = async (e) => {
    e.preventDefault();
    if (!nuevoComentario.trim() || !usuario.trim()) return;

    try {
      const res = await axios.post('http://localhost:5000/api/comentarios', {
        texto: nuevoComentario,
        usuario: usuario,
      });

      setComentarios([res.data, ...comentarios]);
      setNuevoComentario('');
      setMensaje(' Comentario publicado con éxito.');
    } catch (err) {
      console.error('Error al guardar comentario:', err);
      setMensaje(' Error al publicar comentario.');
    }
  };

  const darLike = async (id) => {
    try {
      const res = await axios.post(`http://localhost:5000/api/comentarios/${id}/like`, {
        usuario: usuario,
      });

      if (res.data.success) {
        setComentarios(
          comentarios.map((c) =>
            c.id === id ? { ...c, likes: c.likes + 1 } : c
          )
        );
        setMensaje(' Like registrado con éxito.');
      }
    } catch (err) {
      if (err.response?.data?.error) {
        setMensaje(' ' + err.response.data.error);
      } else {
        console.error('Error al dar like:', err);
        setMensaje(' Error al dar like.');
      }
    }
  };

  const eliminarComentario = async (id) => {
    if (!window.confirm("¿Estás seguro de que deseas eliminar este comentario?")) return;

    try {
      await axios.delete(`http://localhost:5000/api/comentarios/${id}`, {
        data: { usuario: usuario }, //  Enviar el usuario en el cuerpo
      });
      setComentarios(comentarios.filter((c) => c.id !== id));
      setMensaje(' Comentario eliminado.');
    } catch (err) {
      console.error('Error al eliminar comentario:', err);
      setMensaje(' Error al eliminar comentario.');
    }
  };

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
        <h1>MindEase</h1>
        <p>Bienvenido/a de nuevo ✨</p>
        <p className="subtext">
          Te ayudamos a gestionar la ansiedad y encontrar paz mental a través de técnicas efectivas, recursos útiles y acompañamiento.
        </p>
      </header>

      <section className="info-section">
        <div className="info-box">
          <h2>¿Qué es la ansiedad?</h2>
          <p>La ansiedad es una respuesta natural del cuerpo ante el estrés. En esta plataforma aprenderás a reconocerla y regularla.</p>
        </div>
        <div className="info-box">
          <h2>¿Cómo podemos ayudarte?</h2>
          <p>Te brindamos estrategias como respiración consciente, meditación, escritura terapéutica y más para que recuperes tu bienestar.</p>
        </div>
        <div className="info-box">
          <h2>Tips para reducir la ansiedad</h2>
          <ul>
            <li>Practica respiración profunda durante 5 minutos al día.</li>
            <li>Escribe tus pensamientos en un diario emocional.</li>
            <li>Pasa tiempo en la naturaleza y desconéctate del celular.</li>
            <li>Haz caminatas suaves o yoga para liberar tensión.</li>
            <li>Escucha música relajante o sonidos de la naturaleza.</li>
          </ul>
        </div>
        <div className="info-box">
          <h2>Recomendaciones adicionales</h2>
          <p>No estás solo/a. Buscar apoyo es una muestra de fortaleza. Puedes hablar con un terapeuta, un amigo de confianza o apoyarte en comunidades que te entiendan. Recuerda: tu salud mental importa.</p>
        </div>
      </section>

      <section className="foro-section">
        <h2>Comentarios</h2>
        <form onSubmit={handleComentarioSubmit} className="comentario-form">
          <textarea
            value={nuevoComentario}
            onChange={(e) => setNuevoComentario(e.target.value)}
            placeholder="Comparte cómo te sientes o deja un mensaje de apoyo..."
            rows="4"
            required
          />
          <button type="submit">Publicar</button>
        </form>

        {mensaje && <p className="mensaje-estado">{mensaje}</p>}

        <div className="comentarios-lista">
          {comentarios.length === 0 ? (
            <p className="sin-comentarios">Sé el primero en comentar </p>
          ) : (
            comentarios.map((comentario) => (
              <div key={comentario.id} className="comentario">
                <strong>{comentario.usuario}</strong>
                <p>{comentario.texto}</p>
                <div className="comentario-footer">
                  <span className="comentario-fecha">
                    {new Date(comentario.fecha).toLocaleString()}
                  </span>
                  <button
                    className="like-btn"
                    onClick={() => darLike(comentario.id)}
                  >
                    👍 {comentario.likes || 0}
                  </button>
                  {comentario.usuario === usuario && (
                    <button
                      className="delete-btn"
                      onClick={() => eliminarComentario(comentario.id)}
                    >
                      Eliminar
                    </button>
                  )}
                </div>
              </div>
            ))
          )}
        </div>
      </section>

      <footer className="footer">
        <p>© 2025 MindEase. Todos los derechos reservados.</p>
      </footer>
    </div>
  );
};

export default Principal;
