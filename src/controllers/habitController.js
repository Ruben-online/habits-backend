const Habit = require('../models/Habit')

// Normalizar fecha
const normalizeDate = (date) => {
  const d = new Date(date)
  d.setHours(0, 0, 0, 0)
  return d
}

// ➕ CREAR HÁBITO (FIX PRINCIPAL)
const createHabit = async (req, res) => {
  try {
    const habit = await Habit.create({
      title: req.body.title,
      description: req.body.description,
      user: req.user._id // 🔥 CLAVE
    })

    res.status(201).json({
      message: 'Habito creado',
      habit
    })

  } catch (error) {
    res.status(400).json({
      message: 'Error al crear habito',
      error: error.message
    })
  }
}

// 📌 LISTAR HÁBITOS SOLO DEL USUARIO (FIX IMPORTANTE)
const getHabits = async (req, res) => {
  try {
    const habits = await Habit.find({ user: req.user._id })

    const today = normalizeDate(new Date())

    for (let habit of habits) {
      if (habit.lastCompleted) {
        const lastCompleted = normalizeDate(habit.lastCompleted)

        const diffDays = (today - lastCompleted) / 86400000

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

// 🔍 GET BY ID
const getHabitById = async (req, res) => {
  try {
    const habit = await Habit.findById(req.params.id)

    if (!habit) {
      return res.status(404).json({ message: 'Habito no encontrado' })
    }

    res.json(habit)

  } catch (error) {
    res.status(500).json({ message: error.message })
  }
}

// ✏️ UPDATE
const updateHabit = async (req, res) => {
  try {
    const habit = await Habit.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    )

    if (!habit) {
      return res.status(404).json({ message: 'Habito no encontrado' })
    }

    res.json({ message: 'Habito actualizado', habit })

  } catch (error) {
    res.status(400).json({ message: error.message })
  }
}

// ❌ DELETE
const deleteHabit = async (req, res) => {
  try {
    const habit = await Habit.findByIdAndDelete(req.params.id)

    if (!habit) {
      return res.status(404).json({ message: 'Habito no encontrado' })
    }

    res.json({ message: 'Habito eliminado' })

  } catch (error) {
    res.status(500).json({ message: error.message })
  }
}

// ✔ COMPLETAR HÁBITO
const completeHabit = async (req, res) => {
  try {
    const habit = await Habit.findById(req.params.id)

    if (!habit) {
      return res.status(404).json({ message: 'Habito no encontrado' })
    }

    const today = normalizeDate(new Date())

    let lastCompleted = habit.lastCompleted
    if (lastCompleted) lastCompleted = normalizeDate(lastCompleted)

    const diffDays = lastCompleted ? (today - lastCompleted) / 86400000 : null

    if (diffDays === 1) {
      habit.currentStreak += 1
    } else {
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