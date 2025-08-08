const express = require('express');
const router = express.Router();
const mysql = require('mysql2');
require('dotenv').config();

// Conexión a la base de datos
const db = mysql.createConnection({
  host: process.env.DB_HOST,
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME,
});

// Obtener todos los comentarios
router.get('/', (req, res) => {
  const sql = 'SELECT * FROM comentarios ORDER BY fecha DESC';
  db.query(sql, (err, results) => {
    if (err) {
      console.error(' Error al obtener comentarios:', err);
      return res.status(500).json({ error: 'Error al obtener comentarios' });
    }
    res.json(results);
  });
});

// Guardar nuevo comentario
router.post('/', (req, res) => {
  const { texto, usuario } = req.body;

  if (!texto || !usuario) {
    return res.status(400).json({ error: 'Texto y usuario son requeridos' });
  }

  const sql = 'INSERT INTO comentarios (texto, usuario) VALUES (?, ?)';
  db.query(sql, [texto, usuario], (err, result) => {
    if (err) {
      console.error(' Error al guardar comentario:', err);
      return res.status(500).json({ error: 'Error al guardar comentario' });
    }

    res.json({
      id: result.insertId,
      texto,
      usuario,
      fecha: new Date(),
      likes: 0,
      success: true,
      message: 'Comentario guardado con éxito '
    });
  });
});

// Guardar un like (solo uno por usuario por comentario)
router.post('/:id/like', (req, res) => {
  const comentarioId = req.params.id;
  const { usuario } = req.body;

  if (!usuario || usuario.trim() === '') {
    return res.status(400).json({ error: 'El nombre de usuario es requerido' });
  }

  const verificarLike = 'SELECT * FROM likes WHERE comentario_id = ? AND usuario = ?';
  db.query(verificarLike, [comentarioId, usuario], (err, results) => {
    if (err) {
      console.error(' Error al verificar like:', err);
      return res.status(500).json({ error: 'Error al verificar like' });
    }

    if (results.length > 0) {
      return res.status(400).json({ error: 'Ya diste like a este comentario' });
    }

    const insertarLike = 'INSERT INTO likes (comentario_id, usuario) VALUES (?, ?)';
    db.query(insertarLike, [comentarioId, usuario], (err2) => {
      if (err2) {
        console.error('Error al guardar like:', err2);
        return res.status(500).json({ error: 'Error al guardar like' });
      }

      const actualizarLikes = 'UPDATE comentarios SET likes = likes + 1 WHERE id = ?';
      db.query(actualizarLikes, [comentarioId], (err3) => {
        if (err3) {
          console.error(' Error al actualizar contador de likes:', err3);
          return res.status(500).json({ error: 'Error al actualizar contador' });
        }

        res.json({ success: true, message: 'Like guardado con éxito ' });
      });
    });
  });
});

// Eliminar comentario (solo si lo hizo el mismo usuario)
router.delete('/:id', (req, res) => {
  const comentarioId = req.params.id;
  const { usuario } = req.body;

  console.log(' Solicitud de eliminación - Comentario ID:', comentarioId, 'Usuario:', usuario);

  if (!usuario) {
    return res.status(400).json({ error: 'Usuario requerido para eliminar comentario' });
  }

  const sql = 'DELETE FROM comentarios WHERE id = ? AND usuario = ?';
  db.query(sql, [comentarioId, usuario], (err, result) => {
    if (err) {
      console.error(' Error al eliminar comentario:', err);
      return res.status(500).json({ error: 'Error al eliminar comentario' });
    }

    if (result.affectedRows === 0) {
      return res.status(403).json({ error: 'No tienes permiso para eliminar este comentario' });
    }

    res.json({ success: true, message: 'Comentario eliminado correctamente ' });
  });
});

module.exports = router;
