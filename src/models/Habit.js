const mongoose = require('mongoose')

// Esquema del hábito
const habitSchema = new mongoose.Schema(
    {
        title: {
            type: String,
            required: true,
            trim: true
        },
        description: {
            type: String,
            default: ''
        },
        currentStreak: {
            type: Number,
            default: 0
        },
        bestStreak: {
            type: Number,
            default: 0
        },
        lastCompleted: {
            type: Date,
            default: null
        },
        user: {
            type: mongoose.Schema.Types.ObjectId,
            ref: 'User',
            required: true
        }
    },
    {
        timestamps: true // Crea automáticamente createdAt y updatedAt
    }
)

module.exports = mongoose.model('Habit', habitSchema)