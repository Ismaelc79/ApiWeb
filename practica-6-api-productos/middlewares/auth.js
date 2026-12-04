// middlewares/auth.js
const jwt = require('jsonwebtoken')

// Verifica que la petición traiga un token JWT válido
const verificarToken = (req, res, next) => {
    // El token viaja en el encabezado: Authorization: Bearer <token>
    const encabezado = req.headers.authorization

    // Si no existe o no empieza con "Bearer ", responde 401
    if (!encabezado || !encabezado.startsWith('Bearer ')) {
        return res.status(401).json({ mensaje: 'Token no proporcionado' })
    }

    // Se separa "Bearer" del token y se toma solo el token
    const token = encabezado.split(' ')[1]

    try {
        // Si la firma no coincide o el token expiró, jwt.verify lanza un error
        const datos = jwt.verify(token, process.env.JWT_SECRET)

        // Se guardan los datos del token (el id del usuario) para usarlos después
        req.usuario = datos

        // Todo bien: pasa al controlador
        next()
    } catch (error) {
        res.status(401).json({ mensaje: 'Token invalido o expirado' })
    }
}

module.exports = verificarToken