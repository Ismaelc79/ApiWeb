# Práctica 8 - API de Productos con MVC y autenticación JWT

API REST de productos hecha con Node.js, Express y Mongoose, organizada con el patrón MVC. Incluye registro e inicio de sesión de usuarios con token JWT: las operaciones que modifican datos (crear, actualizar y eliminar productos) solo pueden hacerlas usuarios autenticados.

## Tecnologías

- Node.js
- Express
- Mongoose (MongoDB, base de datos `tienda`)
- dotenv
- bcryptjs (encriptación de contraseñas)
- jsonwebtoken (creación y verificación de tokens)

## Estructura del proyecto

```
practica-6-api-productos/
├── app.js                          configura Express, conecta a MongoDB y monta las rutas
├── .env                            variables de entorno (no se sube a GitHub)
├── .gitignore
├── package.json
├── models/
│   ├── Producto.js                 schema de producto
│   └── Usuario.js                  schema de usuario
├── controllers/
│   ├── productoController.js       lógica de cada operación de productos
│   └── authController.js           lógica de registro y login
├── routes/
│   ├── productoRoutes.js           rutas de /productos
│   └── authRoutes.js               rutas de /auth
└── middlewares/
    └── auth.js                     verifica el token JWT
```

## Instalación

1. Clonar el repositorio e instalar las dependencias:

   ```bash
   npm install
   ```

2. Crear un archivo `.env` en la raíz del proyecto:

   ```
   MONGODB_URI=mongodb://127.0.0.1:27017/tienda
   PORT=3000
   JWT_SECRET=escribe_aqui_una_clave_larga_y_dificil_de_adivinar
   ```

   - Si usas MongoDB Atlas, reemplaza `MONGODB_URI` por tu cadena de conexión de Atlas.
   - Para generar una clave segura para `JWT_SECRET`:

     ```bash
     node -e "console.log(require('crypto').randomBytes(48).toString('hex'))"
     ```

3. Iniciar el servidor:

   ```bash
   node app.js
   ```

   En la consola debe aparecer "Conectado a MongoDB" y "Servidor corriendo en http://localhost:3000".

## Endpoints

| Método | Ruta | Acción | Acceso | Respuestas |
|--------|------|--------|--------|------------|
| POST | /auth/registro | Registrar un usuario | Público | 201, 400, 409 |
| POST | /auth/login | Iniciar sesión y recibir el token | Público | 200, 400, 401 |
| GET | /productos | Listar todos los productos | Público | 200 |
| GET | /productos/:id | Obtener un producto por id | Público | 200, 404, 400 |
| POST | /productos | Crear un producto | Requiere token | 201, 400, 401 |
| PUT | /productos/:id | Actualizar un producto | Requiere token | 200, 404, 400, 401 |
| DELETE | /productos/:id | Eliminar un producto | Requiere token | 200, 404, 400, 401 |

## Autenticación

1. Registrar un usuario con `POST /auth/registro`.
2. Iniciar sesión con `POST /auth/login` y copiar el `token` de la respuesta. El token dura 1 hora.
3. En las rutas protegidas, enviar el token en el encabezado:

   ```
   Authorization: Bearer TU_TOKEN
   ```

Sin token, o con un token inválido o expirado, las rutas protegidas responden 401.

### Ejemplo de registro

```http
POST /auth/registro
Content-Type: application/json

{
  "nombre": "Ana Perez",
  "email": "ana@correo.com",
  "password": "clave123"
}
```

Respuesta (201), sin la contraseña:

```json
{
  "mensaje": "Usuario registrado",
  "usuario": {
    "_id": "665f1c2e8a1b2c3d4e5f6a7b",
    "nombre": "Ana Perez",
    "email": "ana@correo.com"
  }
}
```

### Ejemplo de login

```http
POST /auth/login
Content-Type: application/json

{
  "email": "ana@correo.com",
  "password": "clave123"
}
```

Respuesta (200):

```json
{
  "mensaje": "Login exitoso",
  "token": "eyJhbGciOiJIUzI1NiIs...",
  "usuario": {
    "_id": "665f1c2e8a1b2c3d4e5f6a7b",
    "nombre": "Ana Perez",
    "email": "ana@correo.com"
  }
}
```

### Ejemplo de body para crear o actualizar un producto

```json
{
  "nombre": "Audifonos Bluetooth",
  "descripcion": "Audifonos inalambricos con microfono",
  "precio": 2200
}
```

## Pruebas realizadas

| # | Método | Caso de prueba | Resultado |
|---|--------|----------------|-----------|
| 1 | POST | Registrar un usuario nuevo, sin contraseña en la respuesta | 201 |
| 2 | POST | Registrar de nuevo el mismo email | 409 |
| 3 | POST | Login con credenciales correctas, se recibe el token | 200 |
| 4 | POST | Login con contraseña incorrecta | 401 |
| 5 | GET | Listar los productos sin token | 200 |
| 6 | POST | Crear un producto sin token | 401 |
| 7 | POST | Crear un producto con token válido | 201 |
| 8 | PUT | Actualizar un producto con token válido | 200 |
| 9 | DELETE | Eliminar un producto con un token inválido o alterado | 401 |
| 10 | DELETE | Eliminar un producto con token válido | 200 |

## Autor

Salim Basora - 2025-1975
