<template>
  <aside class="sidebar" :class="{ 'sidebar-open': isOpen }">
    <div class="sidebar-content">
      <nav class="sidebar-nav">
        <router-link
          v-for="item in menuItems"
          :key="item.path"
          :to="item.path"
          class="nav-item"
          :class="{ active: isActive(item.path) }"
        >
          <span class="nav-icon">{{ item.icon }}</span>
          <span class="nav-label">{{ item.label }}</span>
        </router-link>
      </nav>

      <div class="sidebar-footer">
        <div class="footer-info">
          <p class="footer-text">LecturasApp v1.0</p>
          <p class="footer-text text-secondary">© 2024</p>
        </div>
      </div>
    </div>

    <div v-if="isOpen" class="sidebar-overlay" @click="closeSidebar"></div>
  </aside>
</template>

<script setup>
import { computed } from "vue";
import { useRoute } from "vue-router";

const props = defineProps({
  isOpen: {
    type: Boolean,
    default: false,
  },
});

const emit = defineEmits(["close"]);

const route = useRoute();

const menuItems = [
  {
    path: "/",
    label: "Dashboard",
    icon: "📊",
  },
  {
    path: "/usuarios",
    label: "Usuarios",
    icon: "👥",
  },
  {
    path: "/lecturas",
    label: "Lecturas",
    icon: "📖",
  },
];

const isActive = (path) => {
  if (path === "/") {
    return route.path === "/";
  }
  return route.path.startsWith(path);
};

const closeSidebar = () => {
  emit("close");
};
</script>

<style scoped>
.sidebar {
  position: fixed;
  top: var(--navbar-height);
  left: 0;
  bottom: 0;
  width: var(--sidebar-width);
  background: var(--bg-primary);
  border-right: 1px solid var(--border-color);
  transition: transform var(--transition-base);
  z-index: 900;
}

.sidebar-content {
  display: flex;
  flex-direction: column;
  height: 100%;
  padding: var(--spacing-lg) 0;
}

.sidebar-nav {
  flex: 1;
  display: flex;
  flex-direction: column;
  gap: var(--spacing-xs);
  padding: 0 var(--spacing-md);
}

.nav-item {
  display: flex;
  align-items: center;
  gap: var(--spacing-md);
  padding: var(--spacing-md);
  color: var(--text-secondary);
  text-decoration: none;
  border-radius: var(--radius-md);
  transition: all var(--transition-base);
  font-weight: 500;
}

.nav-item:hover {
  background-color: var(--bg-secondary);
  color: var(--text-primary);
}

.nav-item.active {
  background-color: var(--primary-color);
  color: var(--text-light);
}

.nav-icon {
  font-size: var(--text-xl);
  width: 24px;
  text-align: center;
}

.nav-label {
  font-size: var(--text-base);
}

.sidebar-footer {
  padding: var(--spacing-lg) var(--spacing-md);
  border-top: 1px solid var(--border-color);
}

.footer-info {
  text-align: center;
}

.footer-text {
  font-size: var(--text-xs);
  color: var(--text-secondary);
  margin: var(--spacing-xs) 0;
}

.sidebar-overlay {
  display: none;
}

@media (max-width: 768px) {
  .sidebar {
    transform: translateX(-100%);
  }

  .sidebar-open {
    transform: translateX(0);
  }

  .sidebar-overlay {
    display: block;
    position: fixed;
    top: var(--navbar-height);
    left: 0;
    right: 0;
    bottom: 0;
    background-color: rgba(0, 0, 0, 0.5);
    z-index: -1;
  }
}
</style>
