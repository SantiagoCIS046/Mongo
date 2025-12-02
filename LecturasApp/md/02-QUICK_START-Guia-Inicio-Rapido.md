# 🚀 Inicio Rápido - LecturasApp

## Pasos para ejecutar la aplicación

### 1️⃣ Preparar el Backend

```bash
# Navegar a la carpeta backend
cd LecturasApp/backend

# Crear archivo .env (si no existe)
# Copiar el contenido de .env.example y ajustar si es necesario
PORT=3000
MONGODB_URI=mongodb://localhost:27017/lecturasdb

# Instalar dependencias (si no están instaladas)
npm install

# Iniciar el servidor
npm start
```

✅ El backend debería estar corriendo en: **http://localhost:3000**

---

### 2️⃣ Preparar el Frontend

Abrir una **nueva terminal** y ejecutar:

```bash
# Navegar a la carpeta frontend
cd LecturasApp/frontend

# Instalar dependencias (si no están instaladas)
npm install

# Iniciar el servidor de desarrollo
npm run dev
```

✅ El frontend estará disponible en: **http://localhost:5173** (o el puerto que indique Vite)

---

## 📋 Checklist Pre-Ejecución

- [ ] MongoDB está instalado y corriendo
- [ ] Node.js está instalado (v14+)
- [ ] Las dependencias del backend están instaladas
- [ ] Las dependencias del frontend están instaladas
- [ ] El archivo `.env` existe en la carpeta backend
- [ ] El puerto 3000 está disponible (backend)
- [ ] El puerto 5173 está disponible (frontend)

---

## 🎯 Primeros Pasos en la Aplicación

1. **Abrir el navegador** en la URL del frontend
2. **Crear usuarios** desde la página "Usuarios"
3. **Registrar lecturas** desde la página "Lecturas"
4. **Ver estadísticas** en el Dashboard
5. **Explorar perfiles** haciendo clic en el ícono 👁️ de cualquier usuario

---

## 🔧 Comandos Útiles

### Backend

```bash
npm start          # Iniciar servidor
npm run dev        # Modo desarrollo (si está configurado)
```

### Frontend

```bash
npm run dev        # Servidor de desarrollo
npm run build      # Compilar para producción
npm run preview    # Vista previa de producción
```

---

## ⚠️ Problemas Comunes

### MongoDB no conecta

```bash
# Verificar que MongoDB esté corriendo
# Windows: Buscar "MongoDB" en servicios
# Mac/Linux: sudo systemctl status mongod
```

### Puerto ocupado

```bash
# Cambiar el puerto en .env (backend)
# O en vite.config.js (frontend)
```

### Errores de CORS

- Verificar que el backend esté en puerto 3000
- Revisar configuración en `backend/app.js`
- Verificar URL en `frontend/src/services/api.js`

---

## 📞 Soporte

Si encuentras problemas:

1. Revisa los logs de la consola
2. Verifica que ambos servidores estén corriendo
3. Consulta el README.md completo
4. Revisa la configuración de MongoDB

---

**¡Listo para usar! 🎉**
