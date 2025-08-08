const bcrypt = require('bcrypt');
const mysql = require('mysql2');
require('dotenv').config();

// Conexión a la base de datos
const db = mysql.createConnection({
  host: process.env.DB_HOST,
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME,
});

exports.register = (req, res) => {
  const { email, password } = req.body;

  console.log('Recibido en /register:', { email, password }); //  Verifica qué llega

  if (!email || !password) {
    console.log(' Faltan campos');
    return res.status(400).json({ message: 'Faltan campos' });
  }

  const saltRounds = 10;
  bcrypt.hash(password, saltRounds, (err, hashedPassword) => {
    if (err) {
      console.log(' Error al encriptar:', err);
      return res.status(500).json({ error: 'Error al encriptar' });
    }

    db.query(
      'INSERT INTO users (email, password) VALUES (?, ?)',
      [email, hashedPassword],
      (err, result) => {
        if (err) {
          console.log(' Error al insertar usuario:', err);

          if (err.code === 'ER_DUP_ENTRY') {
            return res.status(409).json({ message: 'El correo ya existe' });
          }

          return res.status(500).json({ error: 'Error al guardar en la base de datos' });
        }

        console.log(' Usuario registrado con ID:', result.insertId);
        res.status(201).json({ message: 'Usuario registrado con éxito' });
      }
    );
  });
};

exports.login = (req, res) => {
  const { email, password } = req.body;

  console.log(' Recibido en /login:', { email, password });

  db.query('SELECT * FROM users WHERE email = ?', [email], (err, results) => {
    if (err) {
      console.log(' Error al buscar usuario:', err);
      return res.status(500).json({ error: 'Error de servidor' });
    }

    if (results.length === 0) {
      console.log(' Usuario no encontrado');
      return res.status(401).json({ message: 'Credenciales incorrectas' });
    }

    const user = results[0];

    bcrypt.compare(password, user.password, (err, isMatch) => {
      if (err) {
        console.log(' Error al comparar contraseñas:', err);
        return res.status(500).json({ error: 'Error interno' });
      }

      if (!isMatch) {
        console.log(' Contraseña incorrecta');
        return res.status(401).json({ message: 'Credenciales incorrectas' });
      }

      console.log(' Inicio de sesión exitoso');
      res.status(200).json({ message: 'Inicio de sesión exitoso' });
    });
  });
};
