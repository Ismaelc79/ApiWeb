// controllers/authController.js
const bcrypt = require('bcryptjs')
const jwt = require('jsonwebtoken')
const Usuario = require('../models/Usuario')

// POST /auth/registro - Registrar un usuario nuevo
const registrar = async (req, res) => {
    try {
        const { nombre, email, password } = req.body

        // Si falta alguno de los tres campos, responde 400
        if (!nombre || !email || !password) {
            return res.status(400).json({ mensaje: 'Los campos nombre, email y password son obligatorios' })
        }

        // Si ya existe un usuario con ese email, responde 409
        const existente = await Usuario.findOne({ email })
        if (existente) {
            return res.status(409).json({ mensaje: 'Ya existe un usuario con ese email' })
        }

        // Nunca se guarda la contraseña en texto plano: se encripta con bcrypt (10 rondas)
        const passwordEncriptada = await bcrypt.hash(password, 10)

        const nuevoUsuario = await Usuario.create({
            nombre,
            email,
            password: passwordEncriptada
        })

        // Responde 201 con los datos del usuario SIN la contraseña
        res.status(201).json({
            mensaje: 'Usuario registrado',
            usuario: {
                _id: nuevoUsuario._id,
                nombre: nuevoUsuario.nombre,
                email: nuevoUsuario.email
            }
        })
    } catch (error) {
        res.status(500).json({ mensaje: 'Error al registrar el usuario' })
    }
}

// POST /auth/login - Iniciar sesión y recibir el token
const iniciarSesion = async (req, res) => {
    try {
        const { email, password } = req.body

        // Si falta alguno de los dos campos, responde 400
        if (!email || !password) {
            return res.status(400).json({ mensaje: 'Los campos email y password son obligatorios' })
        }

        // Se busca el usuario por email
        const usuario = await Usuario.findOne({ email })

        // Se compara la contraseña enviada con el hash guardado
        // (si el usuario no existe, passwordValida queda en false)
        const passwordValida = usuario && await bcrypt.compare(password, usuario.password)

        // Mismo mensaje si el email no existe o la contraseña es incorrecta,
        // para no revelar si un correo está registrado
        if (!passwordValida) {
            return res.status(401).json({ mensaje: 'Credenciales invalidas' })
        }

        // Se genera el token con el id del usuario, firmado con la clave del .env y válido por 1 hora
        const token = jwt.sign(
            { id: usuario._id },
            process.env.JWT_SECRET,
            { expiresIn: '1h' }
        )

        // Responde 200 con el token y los datos del usuario SIN la contraseña
        res.status(200).json({
            mensaje: 'Login exitoso',
            token,
            usuario: {
                _id: usuario._id,
                nombre: usuario.nombre,
                email: usuario.email
            }
        })
    } catch (error) {
        res.status(500).json({ mensaje: 'Error al iniciar sesion' })
    }
}

module.exports = { registrar, iniciarSesion }