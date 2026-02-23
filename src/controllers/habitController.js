const Habit = require('../models/Habit')

// Crear habito
const createHabit = async (req, res) => {
  try {
    const habit = await Habit.create(req.body)
    res.status(201).json({ message: 'Habito creado', habit })
  } catch (error) {
    res.status(400).json({ message: 'Error al crear habito', error: error.message })
  }
}

// Listar todos los habitos
const getHabits = async (req, res) => {
  try {
    const habits = await Habit.find().populate('user', 'name email') // trae datos basicos del usuario
    res.json(habits)
  } catch (error) {
    res.status(500).json({ message: error.message })
  }
}

// Obtener habito por ID
const getHabitById = async (req, res) => {
  try {
    const habit = await Habit.findById(req.params.id).populate('user', 'name email')
    if (!habit) return res.status(404).json({ message: 'Habito no encontrado' })
    res.json(habit)
  } catch (error) {
    res.status(500).json({ message: error.message })
  }
}

// Actualizar habito (titulo o descripcion)
const updateHabit = async (req, res) => {
  try {
    const habit = await Habit.findByIdAndUpdate(req.params.id, req.body, { new: true })
    if (!habit) return res.status(404).json({ message: 'Habito no encontrado' })
    res.json({ message: 'Habito actualizado', habit })
  } catch (error) {
    res.status(400).json({ message: error.message })
  }
}

// Eliminar habito
const deleteHabit = async (req, res) => {
  try {
    const habit = await Habit.findByIdAndDelete(req.params.id)
    if (!habit) return res.status(404).json({ message: 'Habito no encontrado' })
    res.json({ message: 'Habito eliminado' })
  } catch (error) {
    res.status(500).json({ message: error.message })
  }
}

// Marcar habito como completado
const completeHabit = async (req, res) => {
  try {
    const habit = await Habit.findById(req.params.id)
    if (!habit) return res.status(404).json({ message: 'Habito no encontrado' })

    const today = new Date()
    today.setHours(0, 0, 0, 0) // normalizar a medianoche

    let lastCompleted = habit.lastCompleted
    if (lastCompleted) lastCompleted.setHours(0, 0, 0, 0)

    // Si el ultimo completado fue ayer, racha +1
    if (lastCompleted && (today - lastCompleted === 86400000)) {
      habit.currentStreak += 1
    } 
    // Si no se completo ayer o nunca, racha se reinicia a 1
    else if (!lastCompleted || (today - lastCompleted > 86400000)) {
      habit.currentStreak = 1
    }

    // Actualizar mejor racha si aplica
    if (habit.currentStreak > habit.bestStreak) {
      habit.bestStreak = habit.currentStreak
    }

    habit.lastCompleted = new Date()
    await habit.save()

    res.json({ message: 'Habito completado', habit })
  } catch (error) {
    res.status(500).json({ message: error.message })
  }
}

module.exports = {
  createHabit,
  getHabits,
  getHabitById,
  updateHabit,
  deleteHabit,
  completeHabit
}