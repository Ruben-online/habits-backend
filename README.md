# Habits API 

API REST para gestión de hábitos y usuarios, construida con Node.js, Express y MongoDB.

## Tecnologías
- Node.js
- Express.js
- MongoDB + Mongoose
- Dotenv
- Cors

## Instalación

Clona el repositorio:

```bash
git clone https://github.com/Ruben-online/habits-backend.git
```
Instala dependencias:
npm install

Crea un archivo .env
PORT=3000
MONGO_URI=tu_uri_de_mongodb

Ejecuta el servidor
npm run dev

## Endpoints
Usuarios
- GET /api/users
- POST /api/users
- PUT /api/users/:id
- DELETE /api/users/:id

Habitos
- GET /api/habits
- POST /api/habits
- PUT /api/habits/:id
- DELETE /api/habits/:id



