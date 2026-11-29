# Práctica 7 - API de Productos con MongoDB

API REST de productos hecha con Node.js, Express y Mongoose. 
Los datos se guardan en MongoDB (base de datos `tienda`) en lugar de un arreglo en memoria.

## Tecnologías

- Node.js
- Express
- Mongoose
- dotenv

## Estructura del proyecto

```
practica-6-api-productos/
├── models/
│   └── Producto.js
├── app.js
├── package.json
├── .gitignore
└── .env   (no se sube a GitHub)
```

## Instalación

1. Clonar el repositorio e instalar las dependencias:

   ```bash
   npm install
   ```

2. Crear un archivo `.env` en la raíz con tu cadena de conexión:

   ```
   MONGODB_URI=mongodb://127.0.0.1:27017/tienda
   PORT=3000
   ```

   Si usas MongoDB Atlas, reemplaza `MONGODB_URI` por tu cadena de conexión de Atlas.

3. Iniciar el servidor:

   ```bash
   node app.js
   ```

   En la consola debe aparecer "Conectado a MongoDB" y "Servidor corriendo en http://localhost:3000".

## Endpoints

| Método | Ruta | Acción | Respuestas |
|--------|------|--------|------------|
| GET | /productos | Listar todos los productos | 200 |
| GET | /productos/:id | Obtener un producto por id | 200, 404, 400 |
| POST | /productos | Crear un producto | 201, 400 |
| PUT | /productos/:id | Actualizar un producto | 200, 404, 400 |
| DELETE | /productos/:id | Eliminar un producto | 200, 404, 400 |

## Modelo de producto

| Campo | Tipo | Reglas |
|-------|------|--------|
| nombre | String | Obligatorio |
| descripcion | String | Obligatorio |
| precio | Number | Obligatorio, no negativo |

MongoDB agrega automáticamente `_id` y `__v`.

### Ejemplo de body (POST y PUT)

```json
{
  "nombre": "Audifonos Bluetooth",
  "descripcion": "Audifonos inalambricos con microfono",
  "precio": 2200
}
```

## Pruebas realizadas

1. POST con todos los datos (201)
2. POST sin precio (400)
3. GET listar y obtener uno por `_id` (200)
4. PUT a un producto existente (200)
5. PUT a un producto que no existe (404)
6. DELETE a un producto existente (200)
7. DELETE a un producto que no existe (404)
8. Reinicio del servidor y listado: los datos siguen guardados

## Video de demostración

[Ver video en YouTube](PEGA-AQUI-EL-LINK)

## Autor

Salim Basora 2025-1975 
