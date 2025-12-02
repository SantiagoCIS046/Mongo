<template>
  <nav class="navbar">
    <div class="navbar-container">
      <div class="navbar-brand">
        <button class="menu-toggle" @click="toggleSidebar">
          <span class="hamburger"></span>
        </button>
        <h1 class="brand-title">📚 LecturasApp</h1>
      </div>

      <div class="navbar-actions">
        <div class="stats-quick">
          <div class="stat-item">
            <span class="stat-label">Usuarios</span>
            <span class="stat-value">{{ totalUsuarios }}</span>
          </div>
          <div class="stat-item">
            <span class="stat-label">Lecturas</span>
            <span class="stat-value">{{ totalLecturas }}</span>
          </div>
        </div>
      </div>
    </div>
  </nav>
</template>

<script setup>
import { computed } from "vue";
import { useUsuariosStore } from "../../stores/usuarios";
import { useLecturasStore } from "../../stores/lecturas";

const emit = defineEmits(["toggle-sidebar"]);

const usuariosStore = useUsuariosStore();
const lecturasStore = useLecturasStore();

const totalUsuarios = computed(() => usuariosStore.totalUsuarios);
const totalLecturas = computed(() => lecturasStore.totalLecturas);

const toggleSidebar = () => {
  emit("toggle-sidebar");
};
</script>

<style scoped>
.navbar {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  height: var(--navbar-height);
  background: var(--bg-primary);
  border-bottom: 1px solid var(--border-color);
  box-shadow: var(--shadow-sm);
  z-index: 1000;
}

.navbar-container {
  display: flex;
  align-items: center;
  justify-content: space-between;
  height: 100%;
  padding: 0 var(--spacing-lg);
}

.navbar-brand {
  display: flex;
  align-items: center;
  gap: var(--spacing-md);
}

.menu-toggle {
  display: none;
  background: none;
  border: none;
  cursor: pointer;
  padding: var(--spacing-sm);
  border-radius: var(--radius-md);
  transition: background-color var(--transition-base);
}

.menu-toggle:hover {
  background-color: var(--bg-secondary);
}

.hamburger {
  display: block;
  width: 24px;
  height: 2px;
  background-color: var(--text-primary);
  position: relative;
  transition: background-color var(--transition-base);
}

.hamburger::before,
.hamburger::after {
  content: "";
  position: absolute;
  width: 24px;
  height: 2px;
  background-color: var(--text-primary);
  transition: transform var(--transition-base);
}

.hamburger::before {
  top: -8px;
}

.hamburger::after {
  bottom: -8px;
}

.brand-title {
  font-size: var(--text-xl);
  font-weight: 700;
  color: var(--primary-color);
  margin: 0;
}

.navbar-actions {
  display: flex;
  align-items: center;
  gap: var(--spacing-lg);
}

.stats-quick {
  display: flex;
  gap: var(--spacing-lg);
}

.stat-item {
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: var(--spacing-sm) var(--spacing-md);
  background-color: var(--bg-secondary);
  border-radius: var(--radius-md);
}

.stat-label {
  font-size: var(--text-xs);
  color: var(--text-secondary);
  text-transform: uppercase;
  letter-spacing: 0.05em;
}

.stat-value {
  font-size: var(--text-lg);
  font-weight: 700;
  color: var(--primary-color);
}

@media (max-width: 768px) {
  .menu-toggle {
    display: block;
  }

  .brand-title {
    font-size: var(--text-lg);
  }

  .stats-quick {
    display: none;
  }
}
</style>
