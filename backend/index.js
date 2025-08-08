const express = require('express');
const cors = require('cors');
require('dotenv').config();

const app = express();

// ✅ Middleware esencial
app.use(cors());
app.use(express.json()); // 🔥 Necesario para que funcione req.body en DELETE

// Rutas
const authRoutes = require('./routes/authRoutes');
const comentariosRoutes = require('./routes/comentariosRoutes');
app.use('/api', authRoutes); // rutas de login, registro, etc.
app.use('/api/comentarios', comentariosRoutes); // rutas del foro

// Conexión MySQL
const mysql = require('mysql2');
const db = mysql.createConnection({
  host: process.env.DB_HOST,       
  user: process.env.DB_USER,       
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME,   
});

db.connect((err) => {
  if (err) {
    console.error('❌ Error de conexión a la base de datos:', err);
  } else {
    console.log('✅ Conectado a MySQL correctamente');
  }
});

// Ruta de prueba
app.get('/', (req, res) => {
  res.send('Servidor corriendo correctamente 🟢');
});

// Puerto
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`🚀 Servidor escuchando en el puerto ${PORT}`);
});
