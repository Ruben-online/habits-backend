const express = require('express')
const router = express.Router()
const habitController = require('../controllers/habitController')

// CRUD de habitos
router.post('/', habitController.createHabit)           // Crear
router.get('/', habitController.getHabits)             // Listar todos
router.get('/:id', habitController.getHabitById)       // Obtener 1 hábito
router.put('/:id', habitController.updateHabit)        // Actualizar
router.delete('/:id', habitController.deleteHabit)     // Eliminar
router.patch('/:id/complete', habitController.completeHabit) // Marcar completado

module.exports = router