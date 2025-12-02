<template>
  <div class="dashboard">
    <div class="dashboard-header">
      <h1 class="page-title">📊 Dashboard</h1>
      <p class="page-subtitle">Resumen general de la aplicación</p>
    </div>

    <!-- Tarjetas de estadísticas -->
    <div class="stats-grid">
      <div class="stat-card">
        <div class="stat-icon" style="background-color: rgba(79, 70, 229, 0.1)">
          <span style="color: var(--primary-color)">👥</span>
        </div>
        <div class="stat-content">
          <h3 class="stat-title">Total Usuarios</h3>
          <p class="stat-value">{{ usuariosStore.totalUsuarios }}</p>
          <p class="stat-detail">
            <span class="badge badge-success"
              >{{ usuariosStore.usuariosActivos.length }} activos</span
            >
            <span class="badge badge-danger"
              >{{ usuariosStore.usuariosInactivos.length }} inactivos</span
            >
          </p>
        </div>
      </div>

      <div class="stat-card">
        <div
          class="stat-icon"
          style="background-color: rgba(16, 185, 129, 0.1)"
        >
          <span style="color: var(--secondary-color)">📖</span>
        </div>
        <div class="stat-content">
          <h3 class="stat-title">Total Lecturas</h3>
          <p class="stat-value">{{ lecturasStore.totalLecturas }}</p>
          <p class="stat-detail text-secondary">Registradas en el sistema</p>
        </div>
      </div>

      <div class="stat-card">
        <div
          class="stat-icon"
          style="background-color: rgba(245, 158, 11, 0.1)"
        >
          <span style="color: var(--warning-color)">📊</span>
        </div>
        <div class="stat-content">
          <h3 class="stat-title">Promedio</h3>
          <p class="stat-value">{{ promedioLecturas }}</p>
          <p class="stat-detail text-secondary">Lecturas por usuario</p>
        </div>
      </div>

      <div class="stat-card">
        <div
          class="stat-icon"
          style="background-color: rgba(59, 130, 246, 0.1)"
        >
          <span style="color: var(--info-color)">⭐</span>
        </div>
        <div class="stat-content">
          <h3 class="stat-title">Usuario Destacado</h3>
          <p class="stat-value-small">
            {{ usuarioDestacado?.nombre || "N/A" }}
          </p>
          <p class="stat-detail text-secondary">
            {{ usuarioDestacadoLecturas }} lecturas
          </p>
        </div>
      </div>
    </div>

    <!-- Sección de acciones rápidas -->
    <div class="quick-actions">
      <h2 class="section-title">⚡ Acciones Rápidas</h2>
      <div class="actions-grid">
        <router-link to="/usuarios" class="action-card">
          <span class="action-icon">👥</span>
          <h3 class="action-title">Gestionar Usuarios</h3>
          <p class="action-description">Crear, editar y administrar usuarios</p>
        </router-link>

        <router-link to="/lecturas" class="action-card">
          <span class="action-icon">📖</span>
          <h3 class="action-title">Gestionar Lecturas</h3>
          <p class="action-description">Registrar y administrar lecturas</p>
        </router-link>
      </div>
    </div>

    <!-- Lecturas recientes -->
    <div class="recent-section">
      <h2 class="section-title">📚 Lecturas Recientes</h2>
      <div
        v-if="lecturasStore.lecturasRecientes.length > 0"
        class="recent-list"
      >
        <div
          v-for="lectura in lecturasStore.lecturasRecientes"
          :key="lectura._id"
          class="recent-item"
        >
          <div class="recent-icon">📖</div>
          <div class="recent-content">
            <h4 class="recent-title">{{ lectura.descripcion }}</h4>
            <p class="recent-meta">
              <span class="recent-user">{{
                lectura.userid?.nombre || "Usuario desconocido"
              }}</span>
              <span class="recent-date">{{ formatDate(lectura.fecha) }}</span>
            </p>
          </div>
        </div>
      </div>
      <div v-else class="empty-state">
        <span class="empty-icon">📭</span>
        <p class="empty-text">No hay lecturas registradas aún</p>
      </div>
    </div>
  </div>
</template>

<script setup>
import { computed } from "vue";
import { useUsuariosStore } from "../stores/usuarios";
import { useLecturasStore } from "../stores/lecturas";

const usuariosStore = useUsuariosStore();
const lecturasStore = useLecturasStore();

const promedioLecturas = computed(() => {
  if (usuariosStore.totalUsuarios === 0) return "0";
  const promedio = lecturasStore.totalLecturas / usuariosStore.totalUsuarios;
  return promedio.toFixed(1);
});

const usuarioDestacado = computed(() => {
  if (usuariosStore.usuarios.length === 0) return null;

  const lecturasCount = usuariosStore.usuarios.map((usuario) => ({
    usuario,
    count: lecturasStore.lecturas.filter((l) => l.userid?._id === usuario._id)
      .length,
  }));

  return lecturasCount.sort((a, b) => b.count - a.count)[0]?.usuario;
});

const usuarioDestacadoLecturas = computed(() => {
  if (!usuarioDestacado.value) return 0;
  return lecturasStore.lecturas.filter(
    (l) => l.userid?._id === usuarioDestacado.value._id
  ).length;
});

const formatDate = (date) => {
  return new Date(date).toLocaleDateString("es-ES", {
    year: "numeric",
    month: "short",
    day: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
};
</script>

<style scoped>
.dashboard {
  animation: fadeIn 0.3s ease-in;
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

.dashboard-header {
  margin-bottom: var(--spacing-xl);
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

.stats-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  gap: var(--spacing-lg);
  margin-bottom: var(--spacing-2xl);
}

.stat-card {
  background: var(--bg-primary);
  border-radius: var(--radius-lg);
  padding: var(--spacing-lg);
  box-shadow: var(--shadow-md);
  display: flex;
  gap: var(--spacing-md);
  transition: all var(--transition-base);
}

.stat-card:hover {
  box-shadow: var(--shadow-lg);
  transform: translateY(-2px);
}

.stat-icon {
  width: 60px;
  height: 60px;
  border-radius: var(--radius-lg);
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: var(--text-3xl);
  flex-shrink: 0;
}

.stat-content {
  flex: 1;
}

.stat-title {
  font-size: var(--text-sm);
  color: var(--text-secondary);
  text-transform: uppercase;
  letter-spacing: 0.05em;
  margin-bottom: var(--spacing-xs);
}

.stat-value {
  font-size: var(--text-3xl);
  font-weight: 700;
  color: var(--text-primary);
  margin-bottom: var(--spacing-xs);
}

.stat-value-small {
  font-size: var(--text-xl);
  font-weight: 700;
  color: var(--text-primary);
  margin-bottom: var(--spacing-xs);
}

.stat-detail {
  font-size: var(--text-sm);
  display: flex;
  gap: var(--spacing-sm);
  flex-wrap: wrap;
}

.section-title {
  font-size: var(--text-2xl);
  font-weight: 600;
  color: var(--text-primary);
  margin-bottom: var(--spacing-lg);
}

.quick-actions {
  margin-bottom: var(--spacing-2xl);
}

.actions-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
  gap: var(--spacing-lg);
}

.action-card {
  background: var(--bg-primary);
  border-radius: var(--radius-lg);
  padding: var(--spacing-xl);
  box-shadow: var(--shadow-md);
  text-decoration: none;
  transition: all var(--transition-base);
  display: flex;
  flex-direction: column;
  align-items: center;
  text-align: center;
}

.action-card:hover {
  box-shadow: var(--shadow-lg);
  transform: translateY(-4px);
}

.action-icon {
  font-size: 3rem;
  margin-bottom: var(--spacing-md);
}

.action-title {
  font-size: var(--text-xl);
  font-weight: 600;
  color: var(--text-primary);
  margin-bottom: var(--spacing-sm);
}

.action-description {
  font-size: var(--text-sm);
  color: var(--text-secondary);
}

.recent-section {
  background: var(--bg-primary);
  border-radius: var(--radius-lg);
  padding: var(--spacing-xl);
  box-shadow: var(--shadow-md);
}

.recent-list {
  display: flex;
  flex-direction: column;
  gap: var(--spacing-md);
}

.recent-item {
  display: flex;
  gap: var(--spacing-md);
  padding: var(--spacing-md);
  border-radius: var(--radius-md);
  transition: background-color var(--transition-base);
}

.recent-item:hover {
  background-color: var(--bg-secondary);
}

.recent-icon {
  font-size: var(--text-2xl);
  width: 40px;
  height: 40px;
  display: flex;
  align-items: center;
  justify-content: center;
  background-color: var(--bg-secondary);
  border-radius: var(--radius-md);
  flex-shrink: 0;
}

.recent-content {
  flex: 1;
}

.recent-title {
  font-size: var(--text-base);
  font-weight: 500;
  color: var(--text-primary);
  margin-bottom: var(--spacing-xs);
}

.recent-meta {
  font-size: var(--text-sm);
  color: var(--text-secondary);
  display: flex;
  gap: var(--spacing-md);
  flex-wrap: wrap;
}

.recent-user {
  font-weight: 500;
}

.empty-state {
  text-align: center;
  padding: var(--spacing-2xl);
}

.empty-icon {
  font-size: 4rem;
  display: block;
  margin-bottom: var(--spacing-md);
}

.empty-text {
  font-size: var(--text-lg);
  color: var(--text-secondary);
}

@media (max-width: 768px) {
  .stats-grid {
    grid-template-columns: 1fr;
  }

  .actions-grid {
    grid-template-columns: 1fr;
  }
}
</style>
