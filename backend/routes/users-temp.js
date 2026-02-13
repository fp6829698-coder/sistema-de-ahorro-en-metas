const express = require('express');
const { body, validationResult } = require('express-validator');
const router = express.Router();

// Usuarios temporales en memoria
const users = [];

// Obtener perfil del usuario
router.get('/profile', (req, res) => {
  try {
    // Por ahora, devolvemos un usuario de ejemplo
    const user = {
      id: 1,
      nombre: 'Usuario Demo',
      email: 'demo@example.com',
      fecha_creacion: new Date().toISOString()
    };

    res.json({ user });
  } catch (error) {
    console.error('Error al obtener perfil:', error);
    res.status(500).json({ message: 'Error del servidor' });
  }
});

// Actualizar perfil del usuario
router.put('/profile', [
  body('nombre').optional().notEmpty().withMessage('El nombre no puede estar vacío'),
  body('email').optional().isEmail().withMessage('Email inválido')
], (req, res) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }

    const { nombre, email } = req.body;

    res.json({ message: 'Perfil actualizado exitosamente' });
  } catch (error) {
    console.error('Error al actualizar perfil:', error);
    res.status(500).json({ message: 'Error del servidor' });
  }
});

module.exports = router;
