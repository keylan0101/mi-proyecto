// App.js
import React, { useState } from 'react';
import axios from 'axios';
import {
  BrowserRouter as Router,
  Routes,
  Route,
  useNavigate,
  Navigate
} from 'react-router-dom';

import Principal from './Principal';
import Recursos from './recursos';
import Contacto from './Contacto';
import './App.css';

// COMPONENTE LOGIN
function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [mensaje, setMensaje] = useState('');
  const navigate = useNavigate();

  const handleLogin = async () => {
    try {
      const response = await axios.post('http://localhost:5000/api/login', {
        email,
        password,
      });

      localStorage.setItem('autenticado', 'true');
      localStorage.setItem('usuario', response.data.usuario || email);
      navigate('/principal');
    } catch (error) {
      setMensaje(error.response?.data?.message || 'Credenciales incorrectas');
    }
  };

  const handleRegister = async () => {
    try {
      const response = await axios.post('http://localhost:5000/api/register', {
        email,
        password,
      });
      setMensaje(response.data.message);
    } catch (error) {
      setMensaje(error.response?.data?.message || 'Error al registrar');
    }
  };

  return (
    <div className="container">
      <div className="left-panel">
        <h1>¡Bienvenidos a MindEase! 👋</h1>
        <p>
          Nos alegra tenerte de vuelta.<br />
          Esperamos que la información que encuentres en nuestra página te sea de gran ayuda.
        </p>
      </div>
      <div className="right-panel">
        <div className="form-box">
          <h2>Tu espacio de tranquilidad</h2>
          <p>Ingresa o regístrate para comenzar</p>
          <input
            type="email"
            placeholder="name@example.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
          <input
            type="password"
            placeholder="Contraseña"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
          <button onClick={handleLogin}>Ingresar</button>
          <button className="register-btn" onClick={handleRegister}>Registrarse</button>
          {mensaje && <p className="mensaje-error">{mensaje}</p>}
        </div>
      </div>
    </div>
  );
}

// RUTAS PROTEGIDAS
function RutasProtegidas({ children }) {
  const autenticado = localStorage.getItem('autenticado') === 'true';
  return autenticado ? children : <Navigate to="/" />;
}

// WRAPPER CON TODAS LAS RUTAS
function AppWrapper() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/principal" element={<RutasProtegidas><Principal /></RutasProtegidas>} />
        <Route path="/recursos" element={<RutasProtegidas><Recursos /></RutasProtegidas>} />
        <Route path="/contacto" element={<RutasProtegidas><Contacto /></RutasProtegidas>} />
      </Routes>
    </Router>
  );
}

export default AppWrapper;
