const Habit = require('../models/Habit')

// Función para normalizar fecha
const normalizeDate = (date) => {
  const d = new Date(date)
  d.setHours(0, 0, 0, 0)
  return d
}

// Crear habito
const createHabit = async (req, res) => {
  try {
    const habit = await Habit.create(req.body)
    res.status(201).json({ message: 'Habito creado', habit })
  } catch (error) {
    res.status(400).json({ message: 'Error al crear habito', error: error.message })
  }
}

// Listar todos los habitos (CON VALIDACIÓN DE RACHA)
const getHabits = async (req, res) => {
  try {
    const habits = await Habit.find().populate('user', 'name email')

    const today = normalizeDate(new Date())

    // Revisar cada hábito
    for (let habit of habits) {
      if (habit.lastCompleted) {
        const lastCompleted = normalizeDate(habit.lastCompleted)

        const diffDays = (today - lastCompleted) / 86400000

        // Si pasaron más de 1 día → perdió racha
        if (diffDays > 1) {
          habit.currentStreak = 0
          await habit.save()
        }
      }
    }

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

// Actualizar habito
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

    const today = normalizeDate(new Date())

    let lastCompleted = habit.lastCompleted
    if (lastCompleted) lastCompleted = normalizeDate(lastCompleted)

    const diffDays = lastCompleted ? (today - lastCompleted) / 86400000 : null

    if (diffDays === 1) {
      habit.currentStreak += 1
    } else if (diffDays > 1 || diffDays === null) {
      habit.currentStreak = 1
    }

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