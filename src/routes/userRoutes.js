const express = require('express')
const router = express.Router()
const userController = require('../controllers/userController')

// Registro y login
router.post('/', userController.createUser)        // Crear usuario
router.post('/login', userController.loginUser)    // Login

// CRUD de usuarios
router.get('/', userController.getUsers)           // Listar todos
router.get('/:id', userController.getUserById)     // Obtener 1 usuario
router.put('/:id', userController.updateUser)      // Actualizar
router.delete('/:id', userController.deleteUser)   // Eliminar

module.exports = router