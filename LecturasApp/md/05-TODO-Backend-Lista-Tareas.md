# TODO: Organizar estructura de rutas

## Tareas completadas:

- [x] Crear controlador de lecturas (LecturasApp/backend/controllers/lecturas.js)
- [x] Crear archivo de rutas para lecturas (LecturasApp/backend/routes/lecturas.js)
- [x] Crear archivo principal de rutas (LecturasApp/backend/routes/route.js)
- [x] Corregir importación de ObjectId en modelo lecturas
- [x] Actualizar app.js para usar la nueva estructura de rutas

## Progreso:

- ✅ Todas las tareas completadas exitosamente!

## Estructura final de rutas:

```
LecturasApp/backend/routes/
├── route.js (archivo principal que centraliza todas las rutas)
├── usuario.js (rutas de usuarios)
└── lecturas.js (rutas de lecturas)
```

## Endpoints disponibles:

- `/api/usuario` - Rutas de usuarios (GET, POST, PUT, DELETE)
- `/api/lecturas` - Rutas de lecturas (GET, POST, PUT, DELETE)
