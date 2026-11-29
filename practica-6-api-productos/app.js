 
 // 1. Carga las variables del .env
require('dotenv').config()

const express = require('express')
const mongoose = require('mongoose')
const Producto = require('./models/Producto')

const app = express()
app.use(express.json())

// 2. Conexión a MongoDB con mensaje de éxito o error
mongoose.connect(process.env.MONGODB_URI)
.then(() => console.log('Conectado a MongoDB'))
.catch((error) => console.log('Error al conectar a MongoDB', error.message))

// GET - Listar todos los productos
app.get('/productos', async (req, res) => {
    try {
        const productos = await Producto.find()
        res.json(productos)
    } catch (error) {
        res.status(500).json({ mensaje: 'Error al obtener los productos' })
    }
})

// GET - Obtener un producto por id
app.get('/productos/:id', async (req, res) => {
    try {
        const producto = await Producto.findById(req.params.id)

        // Id con formato válido pero que no existe
        if (!producto) {
            return res.status(404).json({ mensaje: 'Producto no encontrado' })
        }

        res.json(producto)
    } catch (error) {
        // Id con formato inválido (por ejemplo "abc")
        res.status(400).json({ mensaje: 'Id no valido' })
    }
})


// ============================================================
// PRÁCTICA 6
// ============================================================

// POST /productos - Crear nuevo producto
app.post('/productos', async (req, res) => {
    try {
        const { nombre, descripcion, precio } = req.body

        //Se utiliza undefined para que precio 0 pase a la siguiente validación
        if (!nombre || !descripcion || precio === undefined) {
            return res.status(400).json({ mensaje: 'Los campos nombre, descripcion y precio son obligatorios' })
        }

        //Se convierte precio a Float
        const precioNum = parseFloat(precio)

        //Se valida el precio, no puede ser "abc" (no un número) o negativo
        if (isNaN(precioNum) || precioNum < 0) {
            return res.status(400).json({ mensaje: 'El precio debe ser un número no negativo' })
        }

        // MongoDB genera el _id automáticamente
        const nuevoProducto = await Producto.create({ nombre, descripcion, precio: precioNum })

        //Responde 201 y devuelve el nuevo producto
        res.status(201).json(nuevoProducto)
    } catch (error) {
        res.status(400).json({ mensaje: 'No se pudo crear el producto', detalle: error.message })
    }
})

// PUT /productos/:id - Actualizar producto
app.put('/productos/:id', async (req, res) => {
    try {
        //Misma estructura que el POST
        const { nombre, descripcion, precio } = req.body

        if (!nombre || !descripcion || precio === undefined) {
            return res.status(400).json({ mensaje: 'Los campos nombre, descripcion y precio son obligatorios' })
        }

        const precioNum = parseFloat(precio)

        if (isNaN(precioNum) || precioNum < 0) {
            return res.status(400).json({ mensaje: 'El precio debe ser un número no negativo' })
        }

        // new: true devuelve el producto ya actualizado; runValidators aplica las reglas del schema
        const actualizado = await Producto.findByIdAndUpdate(
            req.params.id,
            { nombre, descripcion, precio: precioNum },
            { new: true, runValidators: true }
        )

        //Validación del producto existente
        if (!actualizado) {
            return res.status(404).json({ mensaje: 'Producto no encontrado' })
        }

        //Respuesta 200 y el producto actualizado
        res.status(200).json(actualizado)
    } catch (error) {
        res.status(400).json({ mensaje: 'Id no valido o datos invalidos' })
    }
})

// DELETE /productos/:id - Eliminar producto
app.delete('/productos/:id', async (req, res) => {
    try {
        // findByIdAndDelete elimina y devuelve el documento borrado (o null si no existe)
        const eliminado = await Producto.findByIdAndDelete(req.params.id)

        //Validación del producto existente
        if (!eliminado) {
            return res.status(404).json({ mensaje: 'Producto no encontrado' })
        }

        //Respuesta 200, mensaje de producto eliminado y los datos de dicho producto
        res.status(200).json({ mensaje: 'Producto eliminado', producto: eliminado })
    } catch (error) {
        res.status(400).json({ mensaje: 'Id no valido' })
    }
})

const PORT = process.env.PORT || 3000

app.listen(PORT, () => {
    console.log(`Servidor corriendo en http://localhost:${PORT}`)
})