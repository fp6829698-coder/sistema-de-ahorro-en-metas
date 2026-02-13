const express = require('express');
const { body, validationResult } = require('express-validator');
const router = express.Router();
const { executeQuery } = require('../config/database');
const authMiddleware = require('../middleware/auth');

// Obtener perfil del usuario
router.get('/profile', authMiddleware, async (req, res) => {
  try {
    const users = await executeQuery(
      'SELECT id, nombre, email, fecha_creacion FROM usuarios WHERE id = @userId',
      [{ value: req.user.userId, type: 'Int' }]
    );

    if (users.length === 0) {
      return res.status(404).json({ message: 'Usuario no encontrado' });
    }

    res.json({ user: users[0] });
  } catch (error) {
    console.error('Error al obtener perfil:', error);
    res.status(500).json({ message: 'Error del servidor' });
  }
});

// Actualizar perfil del usuario
router.put('/profile', [
  authMiddleware,
  body('nombre').optional().notEmpty().withMessage('El nombre no puede estar vacío'),
  body('email').optional().isEmail().withMessage('Email inválido')
], async (req, res) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }

    const { nombre, email } = req.body;
    const updateFields = [];
    const params = [{ value: req.user.userId, type: 'Int' }];

    if (nombre) {
      updateFields.push('nombre = @nombre');
      params.push({ value: nombre, type: 'VarChar' });
    }

    if (email) {
      // Verificar si el email ya está en uso por otro usuario
      const existingUser = await executeQuery(
        'SELECT id FROM usuarios WHERE email = @email AND id != @userId',
        [
          { value: email, type: 'VarChar' },
          { value: req.user.userId, type: 'Int' }
        ]
      );

      if (existingUser.length > 0) {
        return res.status(400).json({ message: 'El email ya está en uso' });
      }

      updateFields.push('email = @email');
      params.push({ value: email, type: 'VarChar' });
    }

    if (updateFields.length === 0) {
      return res.status(400).json({ message: 'No hay campos para actualizar' });
    }

    const query = `UPDATE usuarios SET ${updateFields.join(', ')} WHERE id = @userId`;
    await executeQuery(query, params);

    res.json({ message: 'Perfil actualizado exitosamente' });
  } catch (error) {
    console.error('Error al actualizar perfil:', error);
    res.status(500).json({ message: 'Error del servidor' });
  }
});

module.exports = router;
