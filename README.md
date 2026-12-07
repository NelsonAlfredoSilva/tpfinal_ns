# API REST - Gestión de Productos

## Descripción

API REST desarrollada con **Node.js y Express** para la administración de productos, utilizando **Firebase** como base de datos.

La API permite realizar operaciones de consulta, alta y baja de productos, así como también búsquedas específicas mediante el SKU (*Stock Keeping Unit*) utilizando parámetros de consulta (*Query Params*).

Además, implementa un mecanismo de autenticación y autorización mediante **JSON Web Token (JWT)** para proteger las operaciones de alta y baja de productos.

## Tecnologías utilizadas

- **Node.js:** entorno de ejecución de JavaScript.
- **Express:** framework para el desarrollo de servicios web y API REST.
- **Firebase:** servicio utilizado para almacenar y gestionar los datos de los productos.
- **JSON Web Token (JWT):** mecanismo de autenticación y autorización para proteger las rutas.

## Estructura de los productos

Cada producto contiene los siguientes campos:

| Campo | Descripción |
|---|---|
| `categoria` | Categoría a la que pertenece el producto. |
| `nombre` | Nombre o descripción del producto. |
| `precio` | Precio del producto. |
| `sku` | Código único de identificación del producto. |
| `stock` | Cantidad disponible en inventario. |

## Endpoints

La API utiliza las siguientes rutas:

### 1. Consultar productos

**Método:** GET

**Ruta:** `/api/products`

Obtiene el listado de productos registrados.

```http
GET /api/products
```

También permite consultar un producto específico utilizando su SKU mediante un parámetro de consulta:

```http
GET /api/products?sku=PROD001
```

### 2. Dar de alta un producto

**Método:** POST

**Ruta:** `/api/products/create`

Permite registrar un nuevo producto en la base de datos.

```http
POST /api/products/create
```

Ejemplo de Body (JSON):

```json
{
  "categoria": "Electrónica",
  "nombre": "Teclado inalámbrico",
  "precio": 25000,
  "sku": "PROD001",
  "stock": 15
}
```

Esta operación requiere autorización mediante JWT.

### 3. Dar de baja un producto

**Método:** DELETE

**Ruta:** `/api/products`

Permite eliminar un producto utilizando su ID como parámetro de consulta.

```http
DELETE /api/products/123456
```

Esta operación requiere autorización mediante JWT.

## Autenticación y autorización

La API implementa un mecanismo de autenticación y autorización mediante **JSON Web Token (JWT)** para proteger las operaciones de alta y baja de productos.

### Login

**Método:** POST

**Ruta:** `/api/login`

Esta ruta permite solicitar autorización para operar sobre los productos. Una vez validadas las credenciales, la API proporciona un token JWT que deberá utilizarse en las solicitudes protegidas.

### Uso del token

El token obtenido deberá enviarse en el encabezado HTTP `Authorization` utilizando el esquema Bearer.

```http
Authorization: Bearer <token>
```

### Rutas protegidas

| Método | Ruta | Operación |
|---|---|---|
| POST | `/api/products/create` | Alta de productos |
| DELETE | `/api/products` | Baja de productos |

La consulta de productos mediante GET no requiere autorización.

### Usuario de prueba

El proyecto cuenta con un usuario predeterminado (`default_user`), definido en `auth.controllers.js`, que permite probar el mecanismo de autenticación y autorización mediante JWT.

Esta implementación tiene fines exclusivamente académicos y está destinada a facilitar las pruebas de funcionamiento de la API.

## Instalación

Clonar el repositorio:

```bash
git clone URL_DEL_REPOSITORIO
```

Ingresar al directorio del proyecto:

```bash
cd nombre-del-proyecto
```

Instalar las dependencias:

```bash
npm install
```

## Configuración de Firebase

El proyecto utiliza un archivo `.env` para almacenar las variables de entorno necesarias para la conexión con Firebase.

Por razones de seguridad, este archivo no se encuentra incluido en el repositorio.

Para ejecutar el proyecto utilizando una base de datos propia de Firebase, se deberá:

1. Crear un proyecto en Firebase.
2. Configurar las credenciales correspondientes.
3. Crear el archivo `.env` en la raíz del proyecto.
4. Tomar como referencia el archivo `data.js`, donde se encuentran identificadas la mayoría de las variables de entorno necesarias para establecer la conexión con Firebase.

## Ejecución

Iniciar el servidor utilizando el script configurado en `package.json`.

```bash
npm start
```

## Pruebas

Los endpoints pueden probarse utilizando herramientas como **Postman**, enviando las solicitudes HTTP correspondientes.

Para las operaciones protegidas (POST y DELETE), será necesario obtener previamente un token mediante la ruta `/api/login` y enviarlo en el encabezado `Authorization`.

## Autor

Desarrollado por Nelson A. Silva

## Propósito del proyecto

Proyecto de carácter académico desarrollado con el objetivo de poner en práctica conceptos de desarrollo de API REST, manejo de bases de datos con Firebase, operaciones HTTP y mecanismos de autenticación y autorización mediante JWT.