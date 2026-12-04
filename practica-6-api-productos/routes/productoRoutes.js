// routes/productoRoutes.js
const express = require('express')
const router = express.Router()
const verificarToken = require('../middlewares/auth')
const {
    obtenerProductos,
    obtenerProducto,
    crearProducto,
    actualizarProducto,
    eliminarProducto
} = require('../controllers/productoController')

// Rutas públicas
router.get('/', obtenerProductos)
router.get('/:id', obtenerProducto)

// Rutas protegidas: requieren token válido
router.post('/', verificarToken, crearProducto)
router.put('/:id', verificarToken, actualizarProducto)
router.delete('/:id', verificarToken, eliminarProducto)

module.exports = router