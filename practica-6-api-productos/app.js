// 1. Carga las variables del .env
require('dotenv').config()

const express = require('express')
const mongoose = require('mongoose')

const app = express()
app.use(express.json())

// 2. Conexión a MongoDB con mensaje de éxito o error
mongoose.connect(process.env.MONGODB_URI)
.then(() => console.log('Conectado a MongoDB'))
.catch((error) => console.log('Error al conectar a MongoDB', error.message))

// 3. Montaje de las rutas
app.use('/productos', require('./routes/productoRoutes'))
app.use('/auth', require('./routes/authRoutes'))

const PORT = process.env.PORT || 3000

app.listen(PORT, () => {
    console.log(`Servidor corriendo en http://localhost:${PORT}`)
})
