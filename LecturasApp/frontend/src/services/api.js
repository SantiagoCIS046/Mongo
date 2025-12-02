import axios from "axios";

const api = axios.create({
  baseURL: "http://localhost:4500/api",
  headers: {
    "Content-Type": "application/json",
  },
});

// Interceptor para manejar errores globalmente
api.interceptors.response.use(
  (response) => response,
  (error) => {
    console.error("API Error:", error);
    return Promise.reject(error);
  }
);

// Servicios de Usuarios
export const usuariosAPI = {
  getAll: () => api.get("/usuario"),
  create: (data) => api.post("/usuario", data),
  update: (id, data) => api.put(`/usuario/${id}`, data),
  delete: (id) => api.delete(`/usuario/${id}`),
  activar: (id) => api.put(`/usuario/activar/${id}`),
  inactivar: (id) => api.put(`/usuario/inactivar/${id}`),
};

// Servicios de Lecturas
export const lecturasAPI = {
  getAll: () => api.get("/lecturas"),
  create: (data) => api.post("/lecturas", data),
  update: (id, data) => api.put(`/lecturas/${id}`, data),
  delete: (id) => api.delete(`/lecturas/${id}`),
};

export default api;
