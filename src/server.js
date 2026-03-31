const express = require("express")
const cors = require("cors")

const app = express()

app.use(cors())
app.use(express.json())

// 🔥 RUTAS
const habitRoutes = require("./routes/habitRoutes")
const authRoutes = require("./routes/authRoutes")

// ✅ ENDPOINTS CORRECTOS
app.use("/api/habits", habitRoutes)
app.use("/api/auth", authRoutes)

module.exports = app