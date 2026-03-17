const User = require('../models/User')
const bcrypt = require('bcrypt')

// Crear un nuevo usuario
const createUser = async (req, res) => {
  try {
    const { name, email, password } = req.body

    // Hash de la contraseña
    const saltRounds = 10
    const hashedPassword = await bcrypt.hash(password, saltRounds)

    const user = await User.create({
      name,
      email,
      password: hashedPassword
    })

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

// Login de usuario
const loginUser = async (req, res) => {
  try {
    const { email, password } = req.body

    // Buscar usuario por email
    const user = await User.findOne({ email })

    if (!user) {
      return res.status(404).json({ message: 'Usuario no encontrado' })
    }

    // Comparar contraseña con el hash
    const isMatch = await bcrypt.compare(password, user.password)

    if (!isMatch) {
      return res.status(401).json({ message: 'Contraseña incorrecta' })
    }

    res.json({
      message: 'Login exitoso',
      user
    })

  } catch (error) {
    res.status(500).json({ message: error.message })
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
  loginUser,
  getUsers,
  getUserById,
  updateUser,
  deleteUser
}