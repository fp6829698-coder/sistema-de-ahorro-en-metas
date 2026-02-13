const express = require('express');
const { body, validationResult } = require('express-validator');
const router = express.Router();

// Metas de ahorro temporales en memoria
let goals = [];
let transactions = [];
let transactionId = 1;

// Obtener todas las metas de ahorro del usuario
router.get('/', (req, res) => {
  try {
    res.json({ goals });
  } catch (error) {
    console.error('Error al obtener metas de ahorro:', error);
    res.status(500).json({ message: 'Error del servidor' });
  }
});

// Obtener transacciones de una meta
router.get('/:id/transactions', (req, res) => {
  try {
    const goalTransactions = transactions.filter(t => t.meta_id === parseInt(req.params.id));
    res.json({ transactions: goalTransactions });
  } catch (error) {
    console.error('Error al obtener transacciones:', error);
    res.status(500).json({ message: 'Error del servidor' });
  }
});

// Crear una nueva meta de ahorro
router.post('/', [
  body('nombre').notEmpty().withMessage('El nombre es requerido'),
  body('monto_objetivo').isNumeric().withMessage('El monto objetivo debe ser numérico'),
  body('fecha_objetivo').isDate().withMessage('La fecha objetivo es inválida')
], (req, res) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }

    const { nombre, descripcion, monto_objetivo, fecha_objetivo } = req.body;

    const newGoal = {
      id: goals.length + 1,
      nombre,
      descripcion: descripcion || '',
      monto_objetivo: parseFloat(monto_objetivo),
      monto_actual: 0,
      fecha_objetivo,
      fecha_creacion: new Date().toISOString(),
      estado: 'activa'
    };

    goals.push(newGoal);

    res.status(201).json({
      message: 'Meta de ahorro creada exitosamente',
      goalId: newGoal.id
    });
  } catch (error) {
    console.error('Error al crear meta de ahorro:', error);
    res.status(500).json({ message: 'Error del servidor' });
  }
});

// Depositar dinero a una meta
router.post('/:id/deposit', [
  body('monto').isNumeric().withMessage('El monto debe ser numérico'),
  body('descripcion').optional().isString().withMessage('La descripción debe ser texto')
], (req, res) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }

    const { monto, descripcion } = req.body;
    const goalId = parseInt(req.params.id);
    
    const goal = goals.find(g => g.id === goalId);
    if (!goal) {
      return res.status(404).json({ message: 'Meta de ahorro no encontrada' });
    }

    if (goal.estado !== 'activa') {
      return res.status(400).json({ message: 'Solo se pueden depositar en metas activas' });
    }

    // Actualizar monto actual de la meta
    goal.monto_actual += parseFloat(monto);

    // Verificar si la meta se completó
    if (goal.monto_actual >= goal.monto_objetivo) {
      goal.estado = 'completada';
      goal.fecha_actualizacion = new Date().toISOString();
    }

    // Crear transacción
    const transaction = {
      id: transactionId++,
      meta_id: goalId,
      usuario_id: req.user?.userId || 1,
      monto: parseFloat(monto),
      tipo: 'deposito',
      descripcion: descripcion || `Depósito a ${goal.nombre}`,
      fecha_transaccion: new Date().toISOString()
    };

    transactions.push(transaction);

    res.json({
      message: 'Depósito realizado exitosamente',
      transaction,
      goal: {
        ...goal,
        monto_actual: goal.monto_actual,
        estado: goal.estado
      }
    });
  } catch (error) {
    console.error('Error al realizar depósito:', error);
    res.status(500).json({ message: 'Error del servidor' });
  }
});

// Retirar dinero de una meta completada
router.post('/:id/withdraw', [
  body('monto').isNumeric().withMessage('El monto debe ser numérico'),
  body('descripcion').optional().isString().withMessage('La descripción debe ser texto')
], (req, res) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }

    const { monto, descripcion } = req.body;
    const goalId = parseInt(req.params.id);
    
    const goal = goals.find(g => g.id === goalId);
    if (!goal) {
      return res.status(404).json({ message: 'Meta de ahorro no encontrada' });
    }

    if (goal.estado !== 'completada') {
      return res.status(400).json({ message: 'Solo se pueden retirar de metas completadas' });
    }

    if (parseFloat(monto) > goal.monto_actual) {
      return res.status(400).json({ message: 'No se puede retirar más de lo ahorrado' });
    }

    // Actualizar monto actual de la meta
    goal.monto_actual -= parseFloat(monto);

    // Si se retira todo, marcar como cancelada o mantener completada
    if (goal.monto_actual === 0) {
      goal.estado = 'cancelada';
      goal.fecha_actualizacion = new Date().toISOString();
    }

    // Crear transacción
    const transaction = {
      id: transactionId++,
      meta_id: goalId,
      usuario_id: req.user?.userId || 1,
      monto: parseFloat(monto),
      tipo: 'retiro',
      descripcion: descripcion || `Retiro de ${goal.nombre}`,
      fecha_transaccion: new Date().toISOString()
    };

    transactions.push(transaction);

    res.json({
      message: 'Retiro realizado exitosamente',
      transaction,
      goal: {
        ...goal,
        monto_actual: goal.monto_actual,
        estado: goal.estado
      }
    });
  } catch (error) {
    console.error('Error al realizar retiro:', error);
    res.status(500).json({ message: 'Error del servidor' });
  }
});

// Obtener detalles de una meta específica
router.get('/:id', (req, res) => {
  try {
    const goal = goals.find(g => g.id === parseInt(req.params.id));
    
    if (!goal) {
      return res.status(404).json({ message: 'Meta de ahorro no encontrada' });
    }

    // Obtener transacciones de esta meta
    const goalTransactions = transactions.filter(t => t.meta_id === goal.id);
    
    res.json({ 
      goal: {
        ...goal,
        transactions: goalTransactions
      }
    });
  } catch (error) {
    console.error('Error al obtener meta de ahorro:', error);
    res.status(500).json({ message: 'Error del servidor' });
  }
});

// Actualizar una meta de ahorro
router.put('/:id', [
  body('nombre').optional().notEmpty().withMessage('El nombre no puede estar vacío'),
  body('monto_objetivo').optional().isNumeric().withMessage('El monto objetivo debe ser numérico'),
  body('fecha_objetivo').optional().isDate().withMessage('La fecha objetivo es inválida')
], (req, res) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }

    const { nombre, descripcion, monto_objetivo, fecha_objetivo, estado } = req.body;
    const goalIndex = goals.findIndex(g => g.id === parseInt(req.params.id));

    if (goalIndex === -1) {
      return res.status(404).json({ message: 'Meta de ahorro no encontrada' });
    }

    // Actualizar campos
    if (nombre !== undefined) goals[goalIndex].nombre = nombre;
    if (descripcion !== undefined) goals[goalIndex].descripcion = descripcion;
    if (monto_objetivo !== undefined) goals[goalIndex].monto_objetivo = parseFloat(monto_objetivo);
    if (fecha_objetivo !== undefined) goals[goalIndex].fecha_objetivo = fecha_objetivo;
    if (estado !== undefined) goals[goalIndex].estado = estado;

    res.json({ message: 'Meta de ahorro actualizada exitosamente' });
  } catch (error) {
    console.error('Error al actualizar meta de ahorro:', error);
    res.status(500).json({ message: 'Error del servidor' });
  }
});

// Eliminar una meta de ahorro
router.delete('/:id', (req, res) => {
  try {
    const goalIndex = goals.findIndex(g => g.id === parseInt(req.params.id));

    if (goalIndex === -1) {
      return res.status(404).json({ message: 'Meta de ahorro no encontrada' });
    }

    goals.splice(goalIndex, 1);

    res.json({ message: 'Meta de ahorro eliminada exitosamente' });
  } catch (error) {
    console.error('Error al eliminar meta de ahorro:', error);
    res.status(500).json({ message: 'Error del servidor' });
  }
});

module.exports = router;
