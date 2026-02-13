# Sistema de Ahorros

Una aplicación web completa para gestionar metas de ahorro personales, construida con Node.js, React y SQL Server.

## 🏗️ Arquitectura

- **Backend**: Node.js + Express.js + SQL Server
- **Frontend**: React + Tailwind CSS + React Router
- **Base de Datos**: Microsoft SQL Server
- **Autenticación**: JWT (JSON Web Tokens)

## 📁 Estructura del Proyecto

```
sistema-de-ahorros-organizado/
├── backend/                 # API REST
│   ├── config/             # Configuración de base de datos
│   ├── controllers/        # Lógica de negocio
│   ├── middleware/         # Middleware de autenticación
│   ├── models/            # Modelos de datos
│   ├── routes/            # Rutas de la API
│   ├── database.sql       # Script de base de datos
│   ├── package.json       # Dependencias del backend
│   ├── server.js          # Servidor principal
│   ├── server-temp.js     # Servidor modo demo (sin BD)
│   └── .env               # Variables de entorno
├── frontend/               # Aplicación React
│   ├── public/            # Archivos estáticos
│   ├── src/
│   │   ├── components/    # Componentes React
│   │   ├── context/       # Context API
│   │   ├── pages/         # Páginas principales
│   │   ├── services/      # Servicios API
│   │   ├── utils/         # Utilidades
│   │   ├── App.js         # Componente principal
│   │   └── index.js       # Punto de entrada
│   ├── package.json       # Dependencias del frontend
│   └── .env               # Variables de entorno
└── README.md              # Este archivo
```

## 🚀 Configuración Rápida

### Prerrequisitos

- Node.js (v14 o superior)
- SQL Server (2019 o superior)
- npm o yarn

### 1. Configurar la Base de Datos

1. Abre SQL Server Management Studio
2. Ejecuta el script `backend/database.sql` para crear la base de datos y tablas
3. Verifica que la base de datos `sistema_ahorros` se haya creado correctamente

### 2. Configurar el Backend

```bash
# Navegar al directorio del backend
cd backend

# Instalar dependencias
npm install

# Copiar y configurar variables de entorno
copy .env.example .env

# Editar el archivo .env con tu configuración:
DB_SERVER=localhost
DB_DATABASE=sistema_ahorros
DB_USER=sa
DB_PASSWORD=tu_password
JWT_SECRET=your_super_secret_jwt_key_here
```

### 3. Configurar el Frontend

```bash
# Navegar al directorio del frontend
cd frontend

# Instalar dependencias
npm install
```

### 4. Ejecutar la Aplicación

```bash
# Iniciar el backend (en una terminal)
cd backend
npm start

# Iniciar el frontend (en otra terminal)
cd frontend
npm start
```

La aplicación estará disponible en:
- Frontend: http://localhost:3001
- Backend API: http://localhost:3000

## 📋 Funcionalidades

### ✅ Autenticación de Usuarios
- Registro de nuevos usuarios
- Inicio de sesión seguro
- Gestión de perfil
- Tokens JWT para sesiones seguras

### ✅ Gestión de Metas de Ahorro
- Crear metas de ahorro personalizadas
- Establecer montos objetivos y fechas límite
- Seguimiento del progreso
- Editar y eliminar metas
- Visualización de estadísticas

### ✅ Gestión de Transacciones
- **Depósitos**: Agregar dinero a metas activas
- **Retiros**: Retirar dinero solo de metas completadas
- **Historial**: Ver todas las transacciones con fechas y descripciones
- **Auto-completado**: Las metas se marcan como completadas al alcanzar el objetivo

### ✅ Dashboard Interactivo
- Resumen de todas las metas
- Estadísticas generales de ahorro
- Progreso visual con barras y porcentajes
- Acceso rápido a funciones principales

## 🔧 Variables de Entorno

### Backend (.env)
```env
# Configuración de la base de datos SQL Server
DB_SERVER=localhost
DB_DATABASE=sistema_ahorros
DB_USER=sa
DB_PASSWORD=tu_password
DB_ENCRYPT=false

# Configuración del servidor
PORT=3000
NODE_ENV=development

# JWT Secret
JWT_SECRET=your_super_secret_jwt_key_here

# CORS
FRONTEND_URL=http://localhost:3001
```

### Frontend
```env
PORT=3001
REACT_APP_API_URL=http://localhost:3000/api
```

## 🛠️ Tecnologías Utilizadas

### Backend
- **Node.js**: Runtime JavaScript
- **Express.js**: Framework web
- **mssql**: Driver para SQL Server
- **bcryptjs**: Encriptación de contraseñas
- **jsonwebtoken**: Gestión de tokens JWT
- **cors**: Middleware para CORS
- **helmet**: Seguridad HTTP
- **express-validator**: Validación de datos

### Frontend
- **React**: Biblioteca JavaScript para UI
- **React Router**: Navegación en la aplicación
- **Tailwind CSS**: Framework CSS
- **Axios**: Cliente HTTP
- **React Hook Form**: Gestión de formularios
- **React Hot Toast**: Notificaciones
- **Heroicons**: Iconos SVG

## 📊 API Endpoints

### Autenticación
- `POST /api/auth/register` - Registrar usuario
- `POST /api/auth/login` - Iniciar sesión

### Usuarios
- `GET /api/users/profile` - Obtener perfil
- `PUT /api/users/profile` - Actualizar perfil

### Metas de Ahorro
- `GET /api/savings` - Obtener todas las metas
- `POST /api/savings` - Crear nueva meta
- `GET /api/savings/:id` - Obtener meta específica
- `PUT /api/savings/:id` - Actualizar meta
- `DELETE /api/savings/:id` - Eliminar meta

### Transacciones
- `POST /api/savings/:id/deposit` - Depositar a meta
- `POST /api/savings/:id/withdraw` - Retirar de meta completada
- `GET /api/savings/:id/transactions` - Obtener historial de transacciones

## 🔒 Seguridad

- Contraseñas encriptadas con bcrypt
- Tokens JWT con expiración
- Validación de datos de entrada
- Protección contra ataques XSS
- Configuración CORS segura
- Headers de seguridad con Helmet

## 🎯 Modo Demo

El proyecto incluye un **modo demo** (`server-temp.js`) que funciona sin base de datos:

- ✅ Todas las funciones operativas
- ⚠️ Datos temporales (se pierden al reiniciar)
- 🔄 Ideal para pruebas y demostraciones

**Para usar modo demo:**
```bash
cd backend
node server-temp.js
```

## 🐛 Solución de Problemas

### Problemas Comunes

1. **Error de conexión a SQL Server**
   - Verifica que SQL Server esté corriendo
   - Confirma las credenciales en el archivo .env
   - Asegúrate de que el firewall permita la conexión

2. **Error de CORS**
   - Verifica la configuración de FRONTEND_URL en .env
   - Confirma que los puertos sean correctos

3. **Dependencias no encontradas**
   - Ejecuta `npm install` en ambos directorios (backend y frontend)
   - Limpia la caché de npm si es necesario: `npm cache clean --force`

## 🤝 Contribución

1. Fork del proyecto
2. Crear una rama (`git checkout -b feature/nueva-funcionalidad`)
3. Commit de los cambios (`git commit -am 'Agregar nueva funcionalidad'`)
4. Push a la rama (`git push origin feature/nueva-funcionalidad`)
5. Abrir un Pull Request

## 📝 Licencia

Este proyecto está bajo la Licencia MIT. Para más detalles, ver el archivo LICENSE.

## 📞 Contacto

Para soporte o preguntas, por favor abre un issue en el repositorio del proyecto.
