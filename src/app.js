const express = require('express');
const cors = require('cors');
const connectDB = require('./config/db');

const userRoutes = require('./routes/userRoutes');
const habitRoutes = require('./routes/habitRoutes');

const app = express();

// Middleware para permitir peticiones desde otros origenes (frontend)
app.use(cors());

// Middleware para interpretar JSON en las peticiones
app.use(express.json());

connectDB();

// Rutas
app.use('/api/users', userRoutes);
app.use('/api/habits', habitRoutes);

module.exports = app;