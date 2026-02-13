const express = require('express');
const { body, validationResult } = require('express-validator');
const router = express.Router();
const { executeQuery } = require('../config/database');
const authMiddleware = require('../middleware/auth');

// Obtener todas las metas de ahorro del usuario
router.get('/', authMiddleware, async (req, res) => {
  try {
    const goals = await executeQuery(
      `SELECT id, nombre, descripcion, monto_objetivo, monto_actual, 
              fecha_objetivo, fecha_creacion, estado 
       FROM metas_ahorro 
       WHERE usuario_id = @userId 
       ORDER BY fecha_creacion DESC`,
      [{ value: req.user.userId, type: 'Int' }]
    );

    res.json({ goals });
  } catch (error) {
    console.error('Error al obtener metas de ahorro:', error);
    res.status(500).json({ message: 'Error del servidor' });
  }
});

// Crear una nueva meta de ahorro
router.post('/', [
  authMiddleware,
  body('nombre').notEmpty().withMessage('El nombre es requerido'),
  body('monto_objetivo').isNumeric().withMessage('El monto objetivo debe ser numérico'),
  body('fecha_objetivo').isDate().withMessage('La fecha objetivo es inválida')
], async (req, res) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }

    const { nombre, descripcion, monto_objetivo, fecha_objetivo } = req.body;

    const result = await executeQuery(
      `INSERT INTO metas_ahorro 
       (nombre, descripcion, monto_objetivo, monto_actual, fecha_objetivo, usuario_id, fecha_creacion, estado)
       OUTPUT INSERTED.id
       VALUES (@nombre, @descripcion, @monto_objetivo, 0, @fecha_objetivo, @userId, GETDATE(), 'activa')`,
      [
        { value: nombre, type: 'VarChar' },
        { value: descripcion || '', type: 'VarChar' },
        { value: monto_objetivo, type: 'Decimal' },
        { value: fecha_objetivo, type: 'Date' },
        { value: req.user.userId, type: 'Int' }
      ]
    );

    res.status(201).json({
      message: 'Meta de ahorro creada exitosamente',
      goalId: result[0].id
    });
  } catch (error) {
    console.error('Error al crear meta de ahorro:', error);
    res.status(500).json({ message: 'Error del servidor' });
  }
});

// Obtener detalles de una meta específica
router.get('/:id', authMiddleware, async (req, res) => {
  try {
    const goals = await executeQuery(
      `SELECT id, nombre, descripcion, monto_objetivo, monto_actual, 
              fecha_objetivo, fecha_creacion, estado 
       FROM metas_ahorro 
       WHERE id = @goalId AND usuario_id = @userId`,
      [
        { value: req.params.id, type: 'Int' },
        { value: req.user.userId, type: 'Int' }
      ]
    );

    if (goals.length === 0) {
      return res.status(404).json({ message: 'Meta de ahorro no encontrada' });
    }

    res.json({ goal: goals[0] });
  } catch (error) {
    console.error('Error al obtener meta de ahorro:', error);
    res.status(500).json({ message: 'Error del servidor' });
  }
});

// Actualizar una meta de ahorro
router.put('/:id', [
  authMiddleware,
  body('nombre').optional().notEmpty().withMessage('El nombre no puede estar vacío'),
  body('monto_objetivo').optional().isNumeric().withMessage('El monto objetivo debe ser numérico'),
  body('fecha_objetivo').optional().isDate().withMessage('La fecha objetivo es inválida')
], async (req, res) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }

    const { nombre, descripcion, monto_objetivo, fecha_objetivo, estado } = req.body;
    const updateFields = [];
    const params = [
      { value: req.params.id, type: 'Int' },
      { value: req.user.userId, type: 'Int' }
    ];

    if (nombre !== undefined) {
      updateFields.push('nombre = @nombre');
      params.push({ value: nombre, type: 'VarChar' });
    }

    if (descripcion !== undefined) {
      updateFields.push('descripcion = @descripcion');
      params.push({ value: descripcion, type: 'VarChar' });
    }

    if (monto_objetivo !== undefined) {
      updateFields.push('monto_objetivo = @monto_objetivo');
      params.push({ value: monto_objetivo, type: 'Decimal' });
    }

    if (fecha_objetivo !== undefined) {
      updateFields.push('fecha_objetivo = @fecha_objetivo');
      params.push({ value: fecha_objetivo, type: 'Date' });
    }

    if (estado !== undefined) {
      updateFields.push('estado = @estado');
      params.push({ value: estado, type: 'VarChar' });
    }

    if (updateFields.length === 0) {
      return res.status(400).json({ message: 'No hay campos para actualizar' });
    }

    const query = `UPDATE metas_ahorro SET ${updateFields.join(', ')} WHERE id = @goalId AND usuario_id = @userId`;
    const result = await executeQuery(query, params);

    if (result.rowsAffected === 0) {
      return res.status(404).json({ message: 'Meta de ahorro no encontrada' });
    }

    res.json({ message: 'Meta de ahorro actualizada exitosamente' });
  } catch (error) {
    console.error('Error al actualizar meta de ahorro:', error);
    res.status(500).json({ message: 'Error del servidor' });
  }
});

// Eliminar una meta de ahorro
router.delete('/:id', authMiddleware, async (req, res) => {
  try {
    const result = await executeQuery(
      'DELETE FROM metas_ahorro WHERE id = @goalId AND usuario_id = @userId',
      [
        { value: req.params.id, type: 'Int' },
        { value: req.user.userId, type: 'Int' }
      ]
    );

    if (result.rowsAffected === 0) {
      return res.status(404).json({ message: 'Meta de ahorro no encontrada' });
    }

    res.json({ message: 'Meta de ahorro eliminada exitosamente' });
  } catch (error) {
    console.error('Error al eliminar meta de ahorro:', error);
    res.status(500).json({ message: 'Error del servidor' });
  }
});

module.exports = router;
