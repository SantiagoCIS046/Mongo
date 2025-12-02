<template>
  <div class="perfil-page">
    <div v-if="usuario" class="perfil-container">
      <!-- Header del perfil -->
      <div class="perfil-header">
        <button class="btn btn-outline" @click="goBack">← Volver</button>
        <div class="header-content">
          <div class="user-avatar-large">
            {{ usuario.nombre.charAt(0).toUpperCase() }}
          </div>
          <div class="user-info">
            <h1 class="user-name">{{ usuario.nombre }}</h1>
            <p class="user-email">{{ usuario.email }}</p>
            <span
              class="badge"
              :class="usuario.estado === 1 ? 'badge-success' : 'badge-danger'"
            >
              {{ usuario.estado === 1 ? "Activo" : "Inactivo" }}
            </span>
          </div>
        </div>
      </div>

      <!-- Información del usuario -->
      <div class="info-section">
        <h2 class="section-title">📋 Información Personal</h2>
        <div class="info-grid">
          <div class="info-card">
            <span class="info-icon">🎂</span>
            <div>
              <p class="info-label">Edad</p>
              <p class="info-value">{{ usuario.edad || "No especificada" }}</p>
            </div>
          </div>
          <div class="info-card">
            <span class="info-icon">📅</span>
            <div>
              <p class="info-label">Fecha de Nacimiento</p>
              <p class="info-value">
                {{ formatDate(usuario.fechanacimiento) }}
              </p>
            </div>
          </div>
          <div class="info-card">
            <span class="info-icon">📧</span>
            <div>
              <p class="info-label">Email</p>
              <p class="info-value">{{ usuario.email }}</p>
            </div>
          </div>
          <div class="info-card">
            <span class="info-icon">📊</span>
            <div>
              <p class="info-label">Total Lecturas</p>
              <p class="info-value">{{ lecturasUsuario.length }}</p>
            </div>
          </div>
        </div>
      </div>

      <!-- Lecturas del usuario -->
      <div class="lecturas-section">
        <div class="section-header">
          <h2 class="section-title">📚 Lecturas Registradas</h2>
          <button class="btn btn-primary" @click="openCreateModal">
            ➕ Nueva Lectura
          </button>
        </div>

        <Alert
          :show="alert.show"
          :type="alert.type"
          :message="alert.message"
          @close="alert.show = false"
        />

        <div v-if="lecturasUsuario.length > 0" class="lecturas-list">
          <div
            v-for="lectura in lecturasUsuario"
            :key="lectura._id"
            class="lectura-item"
          >
            <div class="lectura-content">
              <div class="lectura-icon">📖</div>
              <div class="lectura-details">
                <p class="lectura-description">{{ lectura.descripcion }}</p>
                <p class="lectura-date">{{ formatDateTime(lectura.fecha) }}</p>
              </div>
            </div>
            <div class="lectura-actions">
              <button
                class="btn btn-sm btn-primary"
                @click="openEditModal(lectura)"
                title="Editar"
              >
                ✏️
              </button>
              <button
                class="btn btn-sm btn-danger"
                @click="confirmDelete(lectura)"
                title="Eliminar"
              >
                🗑️
              </button>
            </div>
          </div>
        </div>

        <div v-else class="empty-state">
          <span class="empty-icon">📭</span>
          <p class="empty-text">Este usuario no tiene lecturas registradas</p>
          <button class="btn btn-primary mt-3" @click="openCreateModal">
            Crear primera lectura
          </button>
        </div>
      </div>
    </div>

    <div v-else class="loading-state">
      <div class="spinner"></div>
      <p>Cargando información del usuario...</p>
    </div>

    <!-- Modal Crear/Editar Lectura -->
    <Modal
      v-model="showModal"
      :title="isEditing ? 'Editar Lectura' : 'Nueva Lectura'"
    >
      <form @submit.prevent="saveLectura">
        <div class="form-group">
          <label class="label">Usuario</label>
          <input :value="usuario?.nombre" type="text" class="input" disabled />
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
            :value="formatDateTime(formData.fecha)"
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
import { ref, computed, onMounted } from "vue";
import { useRoute, useRouter } from "vue-router";
import { useUsuariosStore } from "../stores/usuarios";
import { useLecturasStore } from "../stores/lecturas";
import Modal from "../components/common/Modal.vue";
import Alert from "../components/common/Alert.vue";

const route = useRoute();
const router = useRouter();
const usuariosStore = useUsuariosStore();
const lecturasStore = useLecturasStore();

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
  descripcion: "",
  fecha: null,
});

const usuario = computed(() => {
  return usuariosStore.getUsuarioById(route.params.id);
});

const lecturasUsuario = computed(() => {
  return lecturasStore
    .getLecturasByUsuario(route.params.id)
    .sort((a, b) => new Date(b.fecha) - new Date(a.fecha));
});

const formatDate = (date) => {
  if (!date) return "No especificada";
  return new Date(date).toLocaleDateString("es-ES", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });
};

const formatDateTime = (date) => {
  if (!date) return "N/A";
  return new Date(date).toLocaleDateString("es-ES", {
    year: "numeric",
    month: "long",
    day: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
};

const goBack = () => {
  router.push("/usuarios");
};

const openCreateModal = () => {
  isEditing.value = false;
  formData.value = {
    descripcion: "",
    fecha: null,
  };
  showModal.value = true;
};

const openEditModal = (lectura) => {
  isEditing.value = true;
  formData.value = {
    _id: lectura._id,
    descripcion: lectura.descripcion,
    fecha: lectura.fecha,
  };
  showModal.value = true;
};

const saveLectura = async () => {
  let result;
  if (isEditing.value) {
    result = await lecturasStore.updateLectura(formData.value._id, {
      descripcion: formData.value.descripcion,
    });
  } else {
    result = await lecturasStore.createLectura({
      userid: route.params.id,
      descripcion: formData.value.descripcion,
    });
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

onMounted(() => {
  if (!usuario.value) {
    router.push("/usuarios");
  }
});
</script>

<style scoped>
.perfil-page {
  animation: fadeIn 0.3s ease-in;
}

.perfil-container {
  max-width: 1200px;
  margin: 0 auto;
}

.perfil-header {
  background: linear-gradient(
    135deg,
    var(--primary-color),
    var(--primary-light)
  );
  border-radius: var(--radius-lg);
  padding: var(--spacing-xl);
  margin-bottom: var(--spacing-xl);
  box-shadow: var(--shadow-lg);
  color: white;
}

.header-content {
  display: flex;
  align-items: center;
  gap: var(--spacing-xl);
  margin-top: var(--spacing-lg);
}

.user-avatar-large {
  width: 120px;
  height: 120px;
  border-radius: 50%;
  background: rgba(255, 255, 255, 0.2);
  backdrop-filter: blur(10px);
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 3rem;
  font-weight: 700;
  border: 4px solid rgba(255, 255, 255, 0.3);
  flex-shrink: 0;
}

.user-info {
  flex: 1;
}

.user-name {
  font-size: var(--text-3xl);
  font-weight: 700;
  margin: 0 0 var(--spacing-sm) 0;
}

.user-email {
  font-size: var(--text-lg);
  margin: 0 0 var(--spacing-md) 0;
  opacity: 0.9;
}

.info-section {
  background: var(--bg-primary);
  border-radius: var(--radius-lg);
  padding: var(--spacing-xl);
  margin-bottom: var(--spacing-xl);
  box-shadow: var(--shadow-md);
}

.section-title {
  font-size: var(--text-2xl);
  font-weight: 600;
  color: var(--text-primary);
  margin-bottom: var(--spacing-lg);
}

.info-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  gap: var(--spacing-lg);
}

.info-card {
  display: flex;
  align-items: center;
  gap: var(--spacing-md);
  padding: var(--spacing-lg);
  background: var(--bg-secondary);
  border-radius: var(--radius-md);
  transition: all var(--transition-base);
}

.info-card:hover {
  transform: translateY(-2px);
  box-shadow: var(--shadow-sm);
}

.info-icon {
  font-size: var(--text-3xl);
}

.info-label {
  font-size: var(--text-sm);
  color: var(--text-secondary);
  margin: 0 0 var(--spacing-xs) 0;
}

.info-value {
  font-size: var(--text-lg);
  font-weight: 600;
  color: var(--text-primary);
  margin: 0;
}

.lecturas-section {
  background: var(--bg-primary);
  border-radius: var(--radius-lg);
  padding: var(--spacing-xl);
  box-shadow: var(--shadow-md);
}

.section-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: var(--spacing-lg);
  gap: var(--spacing-md);
}

.lecturas-list {
  display: flex;
  flex-direction: column;
  gap: var(--spacing-md);
}

.lectura-item {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: var(--spacing-lg);
  background: var(--bg-secondary);
  border-radius: var(--radius-md);
  transition: all var(--transition-base);
}

.lectura-item:hover {
  background: var(--bg-tertiary);
  transform: translateX(4px);
}

.lectura-content {
  display: flex;
  gap: var(--spacing-md);
  align-items: flex-start;
  flex: 1;
}

.lectura-icon {
  font-size: var(--text-2xl);
  width: 48px;
  height: 48px;
  display: flex;
  align-items: center;
  justify-content: center;
  background: var(--bg-primary);
  border-radius: var(--radius-md);
  flex-shrink: 0;
}

.lectura-details {
  flex: 1;
}

.lectura-description {
  font-size: var(--text-base);
  color: var(--text-primary);
  margin: 0 0 var(--spacing-xs) 0;
  line-height: 1.5;
}

.lectura-date {
  font-size: var(--text-sm);
  color: var(--text-secondary);
  margin: 0;
}

.lectura-actions {
  display: flex;
  gap: var(--spacing-xs);
}

.empty-state {
  text-align: center;
  padding: var(--spacing-2xl);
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

.loading-state {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  min-height: 400px;
  gap: var(--spacing-lg);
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
  .header-content {
    flex-direction: column;
    text-align: center;
  }

  .info-grid {
    grid-template-columns: 1fr;
  }

  .section-header {
    flex-direction: column;
    align-items: stretch;
  }

  .lectura-item {
    flex-direction: column;
    gap: var(--spacing-md);
  }

  .lectura-actions {
    width: 100%;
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
