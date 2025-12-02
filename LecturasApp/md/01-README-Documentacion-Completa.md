# 📚 LecturasApp - Aplicación de Gestión de Lecturas

Una aplicación web moderna y profesional para gestionar usuarios y sus lecturas, construida con Vue.js 3 y Node.js.

## 🚀 Características

### Frontend

- ✨ Diseño moderno y profesional con CSS personalizado
- 📱 Totalmente responsive (móvil, tablet, desktop)
- 🎨 Interfaz intuitiva con navegación fluida
- 🔄 Actualizaciones en tiempo real
- 🎭 Animaciones y transiciones suaves
- 🔍 Filtros y búsqueda avanzada
- 📊 Dashboard con estadísticas

### Funcionalidades

- **Gestión de Usuarios**: Crear, editar, activar/inactivar y eliminar usuarios
- **Gestión de Lecturas**: Registrar, editar y eliminar lecturas por usuario
- **Perfil de Usuario**: Vista detallada con todas las lecturas del usuario
- **Dashboard**: Resumen general con estadísticas y accesos rápidos

## 🛠️ Tecnologías

### Backend

- Node.js
- Express.js
- MongoDB con Mongoose
- CORS
- dotenv

### Frontend

- Vue.js 3 (Composition API)
- Vue Router 4
- Pinia (State Management)
- Axios
- Vite

## 📋 Requisitos Previos

- Node.js (v14 o superior)
- MongoDB (local o remoto)
- npm o yarn

## 🔧 Instalación

### 1. Clonar el repositorio

```bash
cd LecturasApp
```

### 2. Configurar el Backend

```bash
cd backend
npm install
```

Crear un archivo `.env` en la carpeta `backend`:

```env
PORT=3000
MONGODB_URI=mongodb://localhost:27017/lecturasdb
```

### 3. Configurar el Frontend

```bash
cd ../frontend
npm install
```

## 🚀 Ejecución

### Iniciar el Backend

```bash
cd backend
npm start
```

El servidor estará disponible en: `http://localhost:3000`

### Iniciar el Frontend

En otra terminal:

```bash
cd frontend
npm run dev
```

La aplicación estará disponible en: `http://localhost:5173` (o el puerto que indique Vite)

## 📁 Estructura del Proyecto

```
LecturasApp/
├── backend/
│   ├── controllers/      # Lógica de negocio
│   ├── models/          # Modelos de MongoDB
│   ├── routes/          # Rutas de la API
│   ├── database/        # Configuración de BD
│   └── app.js           # Punto de entrada
│
├── frontend/
│   ├── src/
│   │   ├── assets/      # Estilos y recursos
│   │   ├── components/  # Componentes Vue
│   │   │   ├── common/  # Componentes reutilizables
│   │   │   └── layout/  # Componentes de layout
│   │   ├── router/      # Configuración de rutas
│   │   ├── stores/      # Stores de Pinia
│   │   ├── services/    # Servicios API
│   │   ├── views/       # Páginas principales
│   │   ├── App.vue      # Componente raíz
│   │   └── main.js      # Punto de entrada
│   └── package.json
│
└── README.md
```

## 🌐 API Endpoints

### Usuarios

- `GET /api/usuario` - Obtener todos los usuarios
- `POST /api/usuario` - Crear un usuario
- `PUT /api/usuario/:id` - Actualizar un usuario
- `PUT /api/usuario/activar/:id` - Activar un usuario
- `PUT /api/usuario/inactivar/:id` - Inactivar un usuario
- `DELETE /api/usuario/:id` - Eliminar un usuario

### Lecturas

- `GET /api/lecturas` - Obtener todas las lecturas
- `POST /api/lecturas` - Crear una lectura
- `PUT /api/lecturas/:id` - Actualizar una lectura
- `DELETE /api/lecturas/:id` - Eliminar una lectura

## 📱 Páginas de la Aplicación

1. **Dashboard** (`/`)

   - Estadísticas generales
   - Lecturas recientes
   - Accesos rápidos

2. **Usuarios** (`/usuarios`)

   - Lista de usuarios
   - Filtros por estado
   - Búsqueda
   - CRUD completo

3. **Lecturas** (`/lecturas`)

   - Grid de lecturas
   - Filtros por usuario
   - Búsqueda
   - CRUD completo

4. **Perfil de Usuario** (`/usuario/:id`)
   - Información del usuario
   - Lecturas del usuario
   - Gestión de lecturas

## 🎨 Características de Diseño

- **Paleta de Colores**: Moderna con tonos azules y verdes
- **Tipografía**: Sistema de fuentes nativas para mejor rendimiento
- **Iconos**: Emojis para una interfaz amigable
- **Responsive**: Breakpoints optimizados para todos los dispositivos
- **Animaciones**: Transiciones suaves y feedback visual

## 🔒 Validaciones

- Campos requeridos en formularios
- Validación de email
- Confirmación antes de eliminar
- Mensajes de error y éxito
- Manejo de estados de carga

## 🐛 Solución de Problemas

### El backend no se conecta a MongoDB

- Verificar que MongoDB esté corriendo
- Revisar la URI en el archivo `.env`
- Comprobar los logs del servidor

### El frontend no se conecta al backend

- Verificar que el backend esté corriendo en el puerto 3000
- Revisar la configuración de CORS
- Comprobar la URL en `src/services/api.js`

### Errores de dependencias

```bash
# Limpiar node_modules y reinstalar
rm -rf node_modules package-lock.json
npm install
```

## 📝 Notas de Desarrollo

- El frontend usa Vite para desarrollo rápido
- Hot Module Replacement (HMR) habilitado
- ESLint configurado para mantener código limpio
- Estructura modular y escalable

## 🤝 Contribuciones

Las contribuciones son bienvenidas. Por favor:

1. Fork el proyecto
2. Crea una rama para tu feature
3. Commit tus cambios
4. Push a la rama
5. Abre un Pull Request

## 📄 Licencia

Este proyecto es de código abierto y está disponible bajo la licencia MIT.

## 👨‍💻 Autor

Desarrollado con ❤️ para la gestión eficiente de lecturas.

---

**¡Disfruta usando LecturasApp! 📚✨**
