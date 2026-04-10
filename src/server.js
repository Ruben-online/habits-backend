require('dotenv').config()
const express = require("express")
const cors = require("cors")
const connectDB = require("./src/config/db")

const app = express()

app.use(cors())
app.use(express.json())

connectDB()

const habitRoutes = require("./src/routes/habitRoutes")
const userRoutes = require("./src/routes/userRoutes")

app.use("/api/habits", habitRoutes)
app.use("/api/users", userRoutes)

const PORT = process.env.PORT || 3000
app.listen(PORT, () => console.log(`Servidor corriendo en puerto ${PORT}`))

module.exports = app