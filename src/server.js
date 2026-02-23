require('dotenv').config();
const app = require('./app');

const PORT = process.env.PORT || 3000;

// Levanta el servidor en el puerto configurado
app.listen(PORT, () => {
    console.log(`Servidor corriendo en el puerto: ${PORT}`);
});