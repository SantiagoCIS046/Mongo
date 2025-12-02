<template>
  <div class="lecturas-page">
    <div class="page-header">
      <div>
        <h1 class="page-title">📖 Gestión de Lecturas</h1>
        <p class="page-subtitle">Administra las lecturas del sistema</p>
      </div>
      <button class="btn btn-primary" @click="openCreateModal">
        <span>➕</span>
        Nueva Lectura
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
          placeholder="🔍 Buscar por descripción o usuario..."
        />
      </div>
      <div class="filter-select">
        <select v-model="filterUsuario" class="input">
          <option value="">Todos los usuarios</option>
          <option
            v-for="usuario in usuariosStore.usuariosActivos"
            :key="usuario._id"
            :value="usuario._id"
          >
            {{ usuario.nombre }}
          </option>
        </select>
      </div>
    </div>

    <!-- Grid de lecturas -->
    <div v-if="filteredLecturas.length > 0" class="lecturas-grid">
      <div
        v-for="lectura in filteredLecturas"
        :key="lectura._id"
        class="lectura-card"
      >
        <div class="lectura-header">
          <div class="user-info">
            <div class="user-avatar">
              {{ lectura.userid?.nombre?.charAt(0).toUpperCase() || "?" }}
            </div>
            <div>
              <h3 class="user-name">
                {{ lectura.userid?.nombre || "Usuario desconocido" }}
              </h3>
              <p class="lectura-date">{{ formatDate(lectura.fecha) }}</p>
            </div>
          </div>
          <div class="lectura-actions">
            <button
              class="btn-icon"
              @click="openEditModal(lectura)"
              title="Editar"
            >
              ✏️
            </button>
            <button
              class="btn-icon btn-icon-danger"
              @click="confirmDelete(lectura)"
              title="Eliminar"
            >
              🗑️
            </button>
          </div>
        </div>

        <div class="lectura-body">
          <p class="lectura-description">{{ lectura.descripcion }}</p>
        </div>

        <div class="lectura-footer">
          <span class="badge badge-info">📚 Lectura</span>
        </div>
      </div>
    </div>

    <div v-else class="empty-state">
      <span class="empty-icon">📭</span>
      <p class="empty-text">No se encontraron lecturas</p>
      <button class="btn btn-primary mt-3" @click="openCreateModal">
        Crear primera lectura
      </button>
    </div>

    <!-- Modal Crear/Editar Lectura -->
    <Modal
      v-model="showModal"
      :title="isEditing ? 'Editar Lectura' : 'Nueva Lectura'"
    >
      <form @submit.prevent="saveLectura">
        <div class="form-group">
          <label class="label">Usuario *</label>
          <select
            v-model="formData.userid"
            class="input"
            required
            :disabled="isEditing"
          >
            <option value="">Seleccione un usuario</option>
            <option
              v-for="usuario in usuariosStore.usuariosActivos"
              :key="usuario._id"
              :value="usuario._id"
            >
              {{ usuario.nombre }} - {{ usuario.email }}
            </option>
          </select>
          <small class="text-secondary" v-if="isEditing">
            No se puede cambiar el usuario de una lectura existente
          </small>
        </div>

        <div class="form-group">
          <label class="label">Descripción *</label>
          <textarea
            v-model="formData.descripcion"
            class="input"
            rows="5"
            required
            placeholder="Describe la lectura realizada..."
          ></textarea>
        </div>

        <div class="form-group" v-if="isEditing">
          <label class="label">Fecha</label>
          <input
            :value="formatDate(formData.fecha)"
            type="text"
            class="input"
            disabled
          />
          <small class="text-secondary">La fecha no se puede modificar</small>
        </div>
      </form>

      <template #footer>
        <button class="btn btn-outline" @click="showModal = false">
          Cancelar
        </button>
        <button
          class="btn btn-primary"
          @click="saveLectura"
          :disabled="lecturasStore.loading"
        >
          {{ isEditing ? "Actualizar" : "Crear" }}
        </button>
      </template>
    </Modal>

    <!-- Modal Confirmar Eliminación -->
    <Modal v-model="showDeleteModal" title="Confirmar Eliminación">
      <p>¿Estás seguro de que deseas eliminar esta lectura?</p>
      <div class="delete-preview">
        <p><strong>Usuario:</strong> {{ lecturaToDelete?.userid?.nombre }}</p>
        <p><strong>Descripción:</strong> {{ lecturaToDelete?.descripcion }}</p>
      </div>
      <p class="text-danger mt-2">Esta acción no se puede deshacer.</p>

      <template #footer>
        <button class="btn btn-outline" @click="showDeleteModal = false">
          Cancelar
        </button>
        <button
          class="btn btn-danger"
          @click="deleteLectura"
          :disabled="lecturasStore.loading"
        >
          Eliminar
        </button>
      </template>
    </Modal>
  </div>
</template>

<script setup>
import { ref, computed } from "vue";
import { useUsuariosStore } from "../stores/usuarios";
import { useLecturasStore } from "../stores/lecturas";
import Modal from "../components/common/Modal.vue";
import Alert from "../components/common/Alert.vue";

const usuariosStore = useUsuariosStore();
const lecturasStore = useLecturasStore();

const searchQuery = ref("");
const filterUsuario = ref("");
const showModal = ref(false);
const showDeleteModal = ref(false);
const isEditing = ref(false);
const lecturaToDelete = ref(null);

const alert = ref({
  show: false,
  type: "success",
  message: "",
});

const formData = ref({
  userid: "",
  descripcion: "",
  fecha: null,
});

const filteredLecturas = computed(() => {
  let lecturas = lecturasStore.lecturas;

  // Filtrar por usuario
  if (filterUsuario.value) {
    lecturas = lecturas.filter((l) => l.userid?._id === filterUsuario.value);
  }

  // Filtrar por búsqueda
  if (searchQuery.value) {
    const query = searchQuery.value.toLowerCase();
    lecturas = lecturas.filter(
      (l) =>
        l.descripcion.toLowerCase().includes(query) ||
        l.userid?.nombre?.toLowerCase().includes(query)
    );
  }

  // Ordenar por fecha más reciente
  return [...lecturas].sort((a, b) => new Date(b.fecha) - new Date(a.fecha));
});

const formatDate = (date) => {
  if (!date) return "N/A";
  return new Date(date).toLocaleDateString("es-ES", {
    year: "numeric",
    month: "long",
    day: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
};

const openCreateModal = () => {
  isEditing.value = false;
  formData.value = {
    userid: "",
    descripcion: "",
    fecha: null,
  };
  showModal.value = true;
};

const openEditModal = (lectura) => {
  isEditing.value = true;
  formData.value = {
    _id: lectura._id,
    userid: lectura.userid?._id,
    descripcion: lectura.descripcion,
    fecha: lectura.fecha,
  };
  showModal.value = true;
};

const saveLectura = async () => {
  const data = {
    userid: formData.value.userid,
    descripcion: formData.value.descripcion,
  };

  let result;
  if (isEditing.value) {
    result = await lecturasStore.updateLectura(formData.value._id, {
      descripcion: data.descripcion,
    });
  } else {
    result = await lecturasStore.createLectura(data);
  }

  if (result.success) {
    showAlert("success", result.message);
    showModal.value = false;
  } else {
    showAlert("error", result.message);
  }
};

const confirmDelete = (lectura) => {
  lecturaToDelete.value = lectura;
  showDeleteModal.value = true;
};

const deleteLectura = async () => {
  const result = await lecturasStore.deleteLectura(lecturaToDelete.value._id);

  if (result.success) {
    showAlert("success", result.message);
    showDeleteModal.value = false;
    lecturaToDelete.value = null;
  } else {
    showAlert("error", result.message);
  }
};

const showAlert = (type, message) => {
  alert.value = { show: true, type, message };
  setTimeout(() => {
    alert.value.show = false;
  }, 5000);
};
</script>

<style scoped>
.lecturas-page {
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
  display: grid;
  grid-template-columns: 2fr 1fr;
  gap: var(--spacing-lg);
}

.lecturas-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(350px, 1fr));
  gap: var(--spacing-lg);
}

.lectura-card {
  background: var(--bg-primary);
  border-radius: var(--radius-lg);
  box-shadow: var(--shadow-md);
  overflow: hidden;
  transition: all var(--transition-base);
  display: flex;
  flex-direction: column;
}

.lectura-card:hover {
  box-shadow: var(--shadow-lg);
  transform: translateY(-4px);
}

.lectura-header {
  padding: var(--spacing-lg);
  border-bottom: 1px solid var(--border-color);
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
}

.user-info {
  display: flex;
  gap: var(--spacing-md);
  align-items: center;
}

.user-avatar {
  width: 48px;
  height: 48px;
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
  font-size: var(--text-xl);
  flex-shrink: 0;
}

.user-name {
  font-size: var(--text-base);
  font-weight: 600;
  color: var(--text-primary);
  margin: 0;
}

.lectura-date {
  font-size: var(--text-sm);
  color: var(--text-secondary);
  margin: var(--spacing-xs) 0 0 0;
}

.lectura-actions {
  display: flex;
  gap: var(--spacing-xs);
}

.btn-icon {
  background: none;
  border: none;
  font-size: var(--text-lg);
  cursor: pointer;
  padding: var(--spacing-xs);
  border-radius: var(--radius-md);
  transition: all var(--transition-base);
}

.btn-icon:hover {
  background-color: var(--bg-secondary);
  transform: scale(1.1);
}

.btn-icon-danger:hover {
  background-color: rgba(239, 68, 68, 0.1);
}

.lectura-body {
  padding: var(--spacing-lg);
  flex: 1;
}

.lectura-description {
  font-size: var(--text-base);
  color: var(--text-primary);
  line-height: 1.6;
  margin: 0;
  word-wrap: break-word;
}

.lectura-footer {
  padding: var(--spacing-md) var(--spacing-lg);
  background-color: var(--bg-secondary);
  border-top: 1px solid var(--border-color);
}

.empty-state {
  text-align: center;
  padding: var(--spacing-2xl);
  background: var(--bg-primary);
  border-radius: var(--radius-lg);
  box-shadow: var(--shadow-md);
}

.empty-icon {
  font-size: 5rem;
  display: block;
  margin-bottom: var(--spacing-lg);
  opacity: 0.5;
}

.empty-text {
  font-size: var(--text-xl);
  color: var(--text-secondary);
  margin-bottom: var(--spacing-md);
}

.delete-preview {
  background-color: var(--bg-secondary);
  padding: var(--spacing-md);
  border-radius: var(--radius-md);
  margin: var(--spacing-md) 0;
}

.delete-preview p {
  margin: var(--spacing-sm) 0;
  font-size: var(--text-sm);
}

textarea.input {
  resize: vertical;
  font-family: inherit;
}

@media (max-width: 768px) {
  .page-header {
    flex-direction: column;
  }

  .filters-section {
    grid-template-columns: 1fr;
  }

  .lecturas-grid {
    grid-template-columns: 1fr;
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
