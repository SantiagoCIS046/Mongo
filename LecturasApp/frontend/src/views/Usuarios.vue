<template>
  <div class="usuarios-page">
    <div class="page-header">
      <div>
        <h1 class="page-title">👥 Gestión de Usuarios</h1>
        <p class="page-subtitle">Administra los usuarios del sistema</p>
      </div>
      <button class="btn btn-primary" @click="openCreateModal">
        <span>➕</span>
        Nuevo Usuario
      </button>
    </div>

    <!-- Alertas -->
    <Alert
      :show="alert.show"
      :type="alert.type"
      :message="alert.message"
      @close="alert.show = false"
    />

    <!-- Filtros -->
    <div class="filters-section">
      <div class="search-box">
        <input
          v-model="searchQuery"
          type="text"
          class="input"
          placeholder="🔍 Buscar por nombre o email..."
        />
      </div>
      <div class="filter-buttons">
        <button
          class="btn"
          :class="{
            'btn-primary': filterStatus === 'all',
            'btn-outline': filterStatus !== 'all',
          }"
          @click="filterStatus = 'all'"
        >
          Todos ({{ usuariosStore.totalUsuarios }})
        </button>
        <button
          class="btn"
          :class="{
            'btn-secondary': filterStatus === 'active',
            'btn-outline': filterStatus !== 'active',
          }"
          @click="filterStatus = 'active'"
        >
          Activos ({{ usuariosStore.usuariosActivos.length }})
        </button>
        <button
          class="btn"
          :class="{
            'btn-danger': filterStatus === 'inactive',
            'btn-outline': filterStatus !== 'inactive',
          }"
          @click="filterStatus = 'inactive'"
        >
          Inactivos ({{ usuariosStore.usuariosInactivos.length }})
        </button>
      </div>
    </div>

    <!-- Tabla de usuarios -->
    <div class="table-container">
      <table class="table">
        <thead>
          <tr>
            <th>Nombre</th>
            <th>Email</th>
            <th>Edad</th>
            <th>Fecha Nacimiento</th>
            <th>Estado</th>
            <th>Acciones</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="usuario in filteredUsuarios" :key="usuario._id">
            <td>
              <div class="user-cell">
                <div class="user-avatar">
                  {{ usuario.nombre.charAt(0).toUpperCase() }}
                </div>
                <span class="font-medium">{{ usuario.nombre }}</span>
              </div>
            </td>
            <td>{{ usuario.email }}</td>
            <td>{{ usuario.edad || "N/A" }}</td>
            <td>{{ formatDate(usuario.fechanacimiento) }}</td>
            <td>
              <span
                class="badge"
                :class="usuario.estado === 1 ? 'badge-success' : 'badge-danger'"
              >
                {{ usuario.estado === 1 ? "Activo" : "Inactivo" }}
              </span>
            </td>
            <td>
              <div class="action-buttons">
                <button
                  class="btn btn-sm btn-outline"
                  @click="viewUsuario(usuario)"
                  title="Ver perfil"
                >
                  👁️
                </button>
                <button
                  class="btn btn-sm btn-primary"
                  @click="openEditModal(usuario)"
                  title="Editar"
                >
                  ✏️
                </button>
                <button
                  v-if="usuario.estado === 1"
                  class="btn btn-sm btn-danger"
                  @click="toggleEstado(usuario)"
                  title="Inactivar"
                >
                  🚫
                </button>
                <button
                  v-else
                  class="btn btn-sm btn-secondary"
                  @click="toggleEstado(usuario)"
                  title="Activar"
                >
                  ✓
                </button>
                <button
                  class="btn btn-sm btn-danger"
                  @click="confirmDelete(usuario)"
                  title="Eliminar"
                >
                  🗑️
                </button>
              </div>
            </td>
          </tr>
        </tbody>
      </table>

      <div v-if="filteredUsuarios.length === 0" class="empty-state">
        <span class="empty-icon">👤</span>
        <p class="empty-text">No se encontraron usuarios</p>
      </div>
    </div>

    <!-- Modal Crear/Editar Usuario -->
    <Modal
      v-model="showModal"
      :title="isEditing ? 'Editar Usuario' : 'Nuevo Usuario'"
    >
      <form @submit.prevent="saveUsuario">
        <div class="form-group">
          <label class="label">Nombre *</label>
          <input
            v-model="formData.nombre"
            type="text"
            class="input"
            required
            placeholder="Ingrese el nombre"
          />
        </div>

        <div class="form-group">
          <label class="label">Email *</label>
          <input
            v-model="formData.email"
            type="email"
            class="input"
            required
            placeholder="correo@ejemplo.com"
          />
        </div>

        <div class="form-group">
          <label class="label">Edad</label>
          <input
            v-model.number="formData.edad"
            type="number"
            class="input"
            min="0"
            max="150"
            placeholder="Ingrese la edad"
          />
        </div>

        <div class="form-group">
          <label class="label">Fecha de Nacimiento</label>
          <input v-model="formData.fechanacimiento" type="date" class="input" />
        </div>

        <div class="form-group" v-if="isEditing">
          <label class="label">Estado</label>
          <select v-model.number="formData.estado" class="input">
            <option :value="1">Activo</option>
            <option :value="0">Inactivo</option>
          </select>
        </div>
      </form>

      <template #footer>
        <button class="btn btn-outline" @click="showModal = false">
          Cancelar
        </button>
        <button
          class="btn btn-primary"
          @click="saveUsuario"
          :disabled="usuariosStore.loading"
        >
          {{ isEditing ? "Actualizar" : "Crear" }}
        </button>
      </template>
    </Modal>

    <!-- Modal Confirmar Eliminación -->
    <Modal v-model="showDeleteModal" title="Confirmar Eliminación">
      <p>
        ¿Estás seguro de que deseas eliminar al usuario
        <strong>{{ usuarioToDelete?.nombre }}</strong
        >?
      </p>
      <p class="text-danger mt-2">Esta acción no se puede deshacer.</p>

      <template #footer>
        <button class="btn btn-outline" @click="showDeleteModal = false">
          Cancelar
        </button>
        <button
          class="btn btn-danger"
          @click="deleteUsuario"
          :disabled="usuariosStore.loading"
        >
          Eliminar
        </button>
      </template>
    </Modal>
  </div>
</template>

<script setup>
import { ref, computed } from "vue";
import { useRouter } from "vue-router";
import { useUsuariosStore } from "../stores/usuarios";
import Modal from "../components/common/Modal.vue";
import Alert from "../components/common/Alert.vue";

const router = useRouter();
const usuariosStore = useUsuariosStore();

const searchQuery = ref("");
const filterStatus = ref("all");
const showModal = ref(false);
const showDeleteModal = ref(false);
const isEditing = ref(false);
const usuarioToDelete = ref(null);

const alert = ref({
  show: false,
  type: "success",
  message: "",
});

const formData = ref({
  nombre: "",
  email: "",
  edad: null,
  fechanacimiento: "",
  estado: 1,
});

const filteredUsuarios = computed(() => {
  let usuarios = usuariosStore.usuarios;

  // Filtrar por estado
  if (filterStatus.value === "active") {
    usuarios = usuarios.filter((u) => u.estado === 1);
  } else if (filterStatus.value === "inactive") {
    usuarios = usuarios.filter((u) => u.estado === 0);
  }

  // Filtrar por búsqueda
  if (searchQuery.value) {
    const query = searchQuery.value.toLowerCase();
    usuarios = usuarios.filter(
      (u) =>
        u.nombre.toLowerCase().includes(query) ||
        u.email.toLowerCase().includes(query)
    );
  }

  return usuarios;
});

const formatDate = (date) => {
  if (!date) return "N/A";
  return new Date(date).toLocaleDateString("es-ES");
};

const openCreateModal = () => {
  isEditing.value = false;
  formData.value = {
    nombre: "",
    email: "",
    edad: null,
    fechanacimiento: "",
    estado: 1,
  };
  showModal.value = true;
};

const openEditModal = (usuario) => {
  isEditing.value = true;
  formData.value = {
    _id: usuario._id,
    nombre: usuario.nombre,
    email: usuario.email,
    edad: usuario.edad,
    fechanacimiento: usuario.fechanacimiento
      ? new Date(usuario.fechanacimiento).toISOString().split("T")[0]
      : "",
    estado: usuario.estado,
  };
  showModal.value = true;
};

const saveUsuario = async () => {
  const data = { ...formData.value };

  let result;
  if (isEditing.value) {
    result = await usuariosStore.updateUsuario(data._id, data);
  } else {
    result = await usuariosStore.createUsuario(data);
  }

  if (result.success) {
    showAlert("success", result.message);
    showModal.value = false;
  } else {
    showAlert("error", result.message);
  }
};

const toggleEstado = async (usuario) => {
  let result;
  if (usuario.estado === 1) {
    result = await usuariosStore.inactivarUsuario(usuario._id);
  } else {
    result = await usuariosStore.activarUsuario(usuario._id);
  }

  if (result.success) {
    showAlert("success", result.message);
  } else {
    showAlert("error", result.message);
  }
};

const confirmDelete = (usuario) => {
  usuarioToDelete.value = usuario;
  showDeleteModal.value = true;
};

const deleteUsuario = async () => {
  const result = await usuariosStore.deleteUsuario(usuarioToDelete.value._id);

  if (result.success) {
    showAlert("success", result.message);
    showDeleteModal.value = false;
    usuarioToDelete.value = null;
  } else {
    showAlert("error", result.message);
  }
};

const viewUsuario = (usuario) => {
  router.push(`/usuario/${usuario._id}`);
};

const showAlert = (type, message) => {
  alert.value = { show: true, type, message };
  setTimeout(() => {
    alert.value.show = false;
  }, 5000);
};
</script>

<style scoped>
.usuarios-page {
  animation: fadeIn 0.3s ease-in;
}

.page-header {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  margin-bottom: var(--spacing-xl);
  gap: var(--spacing-md);
}

.page-title {
  font-size: var(--text-3xl);
  font-weight: 700;
  color: var(--text-primary);
  margin-bottom: var(--spacing-sm);
}

.page-subtitle {
  font-size: var(--text-lg);
  color: var(--text-secondary);
}

.filters-section {
  background: var(--bg-primary);
  padding: var(--spacing-lg);
  border-radius: var(--radius-lg);
  box-shadow: var(--shadow-md);
  margin-bottom: var(--spacing-lg);
  display: flex;
  gap: var(--spacing-lg);
  flex-wrap: wrap;
  align-items: center;
}

.search-box {
  flex: 1;
  min-width: 250px;
}

.filter-buttons {
  display: flex;
  gap: var(--spacing-sm);
  flex-wrap: wrap;
}

.user-cell {
  display: flex;
  align-items: center;
  gap: var(--spacing-md);
}

.user-avatar {
  width: 40px;
  height: 40px;
  border-radius: 50%;
  background: linear-gradient(
    135deg,
    var(--primary-color),
    var(--primary-light)
  );
  color: white;
  display: flex;
  align-items: center;
  justify-content: center;
  font-weight: 600;
  font-size: var(--text-lg);
}

.action-buttons {
  display: flex;
  gap: var(--spacing-xs);
  flex-wrap: wrap;
}

.empty-state {
  text-align: center;
  padding: var(--spacing-2xl);
}

.empty-icon {
  font-size: 4rem;
  display: block;
  margin-bottom: var(--spacing-md);
  opacity: 0.5;
}

.empty-text {
  font-size: var(--text-lg);
  color: var(--text-secondary);
}

@media (max-width: 768px) {
  .page-header {
    flex-direction: column;
  }

  .filters-section {
    flex-direction: column;
    align-items: stretch;
  }

  .search-box {
    width: 100%;
  }

  .filter-buttons {
    width: 100%;
  }

  .filter-buttons .btn {
    flex: 1;
  }

  .action-buttons {
    justify-content: center;
  }
}

@keyframes fadeIn {
  from {
    opacity: 0;
    transform: translateY(10px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}
</style>
