import { defineStore } from "pinia";
import { lecturasAPI } from "../services/api";

export const useLecturasStore = defineStore("lecturas", {
  state: () => ({
    lecturas: [],
    loading: false,
    error: null,
  }),

  getters: {
    totalLecturas: (state) => state.lecturas.length,

    getLecturasByUsuario: (state) => (usuarioId) => {
      return state.lecturas.filter((l) => l.userid?._id === usuarioId);
    },

    lecturasRecientes: (state) => {
      return [...state.lecturas]
        .sort((a, b) => new Date(b.fecha) - new Date(a.fecha))
        .slice(0, 5);
    },

    getLecturaById: (state) => (id) => {
      return state.lecturas.find((l) => l._id === id);
    },
  },

  actions: {
    async fetchLecturas() {
      this.loading = true;
      this.error = null;
      try {
        const response = await lecturasAPI.getAll();
        this.lecturas = response.data.lecturas;
      } catch (error) {
        this.error = error.message;
        console.error("Error fetching lecturas:", error);
      } finally {
        this.loading = false;
      }
    },

    async createLectura(lecturaData) {
      this.loading = true;
      this.error = null;
      try {
        const response = await lecturasAPI.create(lecturaData);
        await this.fetchLecturas(); // Refrescar para obtener datos poblados
        return { success: true, message: response.data.msg };
      } catch (error) {
        this.error = error.message;
        return { success: false, message: "Error al crear lectura" };
      } finally {
        this.loading = false;
      }
    },

    async updateLectura(id, lecturaData) {
      this.loading = true;
      this.error = null;
      try {
        const response = await lecturasAPI.update(id, lecturaData);
        const index = this.lecturas.findIndex((l) => l._id === id);
        if (index !== -1) {
          this.lecturas[index] = { ...this.lecturas[index], ...lecturaData };
        }
        return { success: true, message: response.data.msg };
      } catch (error) {
        this.error = error.message;
        return { success: false, message: "Error al actualizar lectura" };
      } finally {
        this.loading = false;
      }
    },

    async deleteLectura(id) {
      this.loading = true;
      this.error = null;
      try {
        const response = await lecturasAPI.delete(id);
        this.lecturas = this.lecturas.filter((l) => l._id !== id);
        return { success: true, message: response.data.msg };
      } catch (error) {
        this.error = error.message;
        return { success: false, message: "Error al eliminar lectura" };
      } finally {
        this.loading = false;
      }
    },
  },
});
