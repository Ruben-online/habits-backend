const User = require('../models/User')

// Crear un nuevo usuario
const createUser = async (req, res) => {
  try {
    const user = await User.create(req.body)
    res.status(201).json({
      message: 'Usuario creado correctamente',
      user
    })
  } catch (error) {
    res.status(400).json({
      message: 'Error al crear usuario',
      error: error.message
    })
  }
}

// Listar todos los usuarios
const getUsers = async (req, res) => {
  try {
    const users = await User.find()
    res.json(users)
  } catch (error) {
    res.status(500).json({ message: error.message })
  }
}

// Obtener un usuario por ID
const getUserById = async (req, res) => {
  try {
    const user = await User.findById(req.params.id)
    if (!user) return res.status(404).json({ message: 'Usuario no encontrado' })
    res.json(user)
  } catch (error) {
    res.status(500).json({ message: error.message })
  }
}

// Actualizar usuario
const updateUser = async (req, res) => {
  try {
    const user = await User.findByIdAndUpdate(req.params.id, req.body, { new: true })
    if (!user) return res.status(404).json({ message: 'Usuario no encontrado' })
    res.json({ message: 'Usuario actualizado', user })
  } catch (error) {
    res.status(400).json({ message: error.message })
  }
}

// Eliminar usuario
const deleteUser = async (req, res) => {
  try {
    const user = await User.findByIdAndDelete(req.params.id)
    if (!user) return res.status(404).json({ message: 'Usuario no encontrado' })
    res.json({ message: 'Usuario eliminado correctamente' })
  } catch (error) {
    res.status(500).json({ message: error.message })
  }
}

module.exports = {
  createUser,
  getUsers,
  getUserById,
  updateUser,
  deleteUser
}