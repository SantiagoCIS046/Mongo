import { defineStore } from "pinia";
import { usuariosAPI } from "../services/api";

export const useUsuariosStore = defineStore("usuarios", {
  state: () => ({
    usuarios: [],
    loading: false,
    error: null,
    selectedUsuario: null,
  }),

  getters: {
    usuariosActivos: (state) => state.usuarios.filter((u) => u.estado === 1),
    usuariosInactivos: (state) => state.usuarios.filter((u) => u.estado === 0),
    totalUsuarios: (state) => state.usuarios.length,
    getUsuarioById: (state) => (id) => state.usuarios.find((u) => u._id === id),
  },

  actions: {
    async fetchUsuarios() {
      this.loading = true;
      this.error = null;
      try {
        const response = await usuariosAPI.getAll();
        this.usuarios = response.data.usuarios;
      } catch (error) {
        this.error = error.message;
        console.error("Error fetching usuarios:", error);
      } finally {
        this.loading = false;
      }
    },

    async createUsuario(usuarioData) {
      this.loading = true;
      this.error = null;
      try {
        const response = await usuariosAPI.create(usuarioData);
        this.usuarios.push(response.data.usuario);
        return { success: true, message: response.data.msg };
      } catch (error) {
        this.error = error.message;
        return { success: false, message: "Error al crear usuario" };
      } finally {
        this.loading = false;
      }
    },

    async updateUsuario(id, usuarioData) {
      this.loading = true;
      this.error = null;
      try {
        const response = await usuariosAPI.update(id, usuarioData);
        const index = this.usuarios.findIndex((u) => u._id === id);
        if (index !== -1) {
          this.usuarios[index] = { ...this.usuarios[index], ...usuarioData };
        }
        return { success: true, message: response.data.msg };
      } catch (error) {
        this.error = error.message;
        return { success: false, message: "Error al actualizar usuario" };
      } finally {
        this.loading = false;
      }
    },

    async deleteUsuario(id) {
      this.loading = true;
      this.error = null;
      try {
        const response = await usuariosAPI.delete(id);
        this.usuarios = this.usuarios.filter((u) => u._id !== id);
        return { success: true, message: response.data.msg };
      } catch (error) {
        this.error = error.message;
        return { success: false, message: "Error al eliminar usuario" };
      } finally {
        this.loading = false;
      }
    },

    async activarUsuario(id) {
      this.loading = true;
      this.error = null;
      try {
        const response = await usuariosAPI.activar(id);
        const index = this.usuarios.findIndex((u) => u._id === id);
        if (index !== -1) {
          this.usuarios[index].estado = 1;
        }
        return { success: true, message: response.data.msg };
      } catch (error) {
        this.error = error.message;
        return { success: false, message: "Error al activar usuario" };
      } finally {
        this.loading = false;
      }
    },

    async inactivarUsuario(id) {
      this.loading = true;
      this.error = null;
      try {
        const response = await usuariosAPI.inactivar(id);
        const index = this.usuarios.findIndex((u) => u._id === id);
        if (index !== -1) {
          this.usuarios[index].estado = 0;
        }
        return { success: true, message: response.data.msg };
      } catch (error) {
        this.error = error.message;
        return { success: false, message: "Error al inactivar usuario" };
      } finally {
        this.loading = false;
      }
    },

    setSelectedUsuario(usuario) {
      this.selectedUsuario = usuario;
    },
  },
});
