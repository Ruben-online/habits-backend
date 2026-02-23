const mongoose = require('mongoose')

// Esquema del usuario
const userschema = new mongoose.Schema(
    {
        name: {
            type: String,
            required: true,
            trim: true
        },
        email: {
            type: String,
            required: true,
            unique: true,
            lowercase: true
        },
        password: {
            type: String,
            required: true
        }
    },
    {
        timestamps: true // Crea automaticamente createdat y updatedat
    }
)

module.exports = mongoose.model('User', userschema)