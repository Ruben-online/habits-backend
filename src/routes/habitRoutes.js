const express = require('express')
const router = express.Router()
const habitController = require('../controllers/habitController')
const authMiddleware = require('../middleware/authMiddleware')

// TODAS las rutas protegidas con middleware
router.post('/', authMiddleware, habitController.createHabit)
router.get('/', authMiddleware, habitController.getHabits)
router.get('/:id', authMiddleware, habitController.getHabitById)
router.put('/:id', authMiddleware, habitController.updateHabit)
router.delete('/:id', authMiddleware, habitController.deleteHabit)
router.patch('/:id/complete', authMiddleware, habitController.completeHabit)

module.exports = router