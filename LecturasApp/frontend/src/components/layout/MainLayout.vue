<template>
  <div class="main-layout">
    <Navbar @toggle-sidebar="toggleSidebar" />
    <Sidebar :is-open="sidebarOpen" @close="closeSidebar" />

    <main class="main-content">
      <div class="content-wrapper">
        <router-view v-slot="{ Component }">
          <transition name="fade" mode="out-in">
            <component :is="Component" />
          </transition>
        </router-view>
      </div>
    </main>
  </div>
</template>

<script setup>
import { ref, onMounted } from "vue";
import Navbar from "./Navbar.vue";
import Sidebar from "./Sidebar.vue";
import { useUsuariosStore } from "../../stores/usuarios";
import { useLecturasStore } from "../../stores/lecturas";

const sidebarOpen = ref(false);
const usuariosStore = useUsuariosStore();
const lecturasStore = useLecturasStore();

const toggleSidebar = () => {
  sidebarOpen.value = !sidebarOpen.value;
};

const closeSidebar = () => {
  sidebarOpen.value = false;
};

// Cargar datos iniciales
onMounted(async () => {
  await usuariosStore.fetchUsuarios();
  await lecturasStore.fetchLecturas();
});
</script>

<style scoped>
.main-layout {
  min-height: 100vh;
  background-color: var(--bg-secondary);
}

.main-content {
  margin-top: var(--navbar-height);
  margin-left: var(--sidebar-width);
  min-height: calc(100vh - var(--navbar-height));
  transition: margin-left var(--transition-base);
}

.content-wrapper {
  padding: var(--spacing-xl);
  max-width: var(--max-width-2xl);
  margin: 0 auto;
}

@media (max-width: 768px) {
  .main-content {
    margin-left: 0;
  }
}

.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.2s ease;
}

.fade-enter-from,
.fade-leave-to {
  opacity: 0;
}
</style>
