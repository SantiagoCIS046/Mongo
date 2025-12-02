import { createRouter, createWebHistory } from "vue-router";

const routes = [
  {
    path: "/",
    name: "Dashboard",
    component: () => import("../views/Dashboard.vue"),
    meta: { title: "Dashboard" },
  },
  {
    path: "/usuarios",
    name: "Usuarios",
    component: () => import("../views/Usuarios.vue"),
    meta: { title: "Gestión de Usuarios" },
  },
  {
    path: "/lecturas",
    name: "Lecturas",
    component: () => import("../views/Lecturas.vue"),
    meta: { title: "Gestión de Lecturas" },
  },
  {
    path: "/usuario/:id",
    name: "PerfilUsuario",
    component: () => import("../views/PerfilUsuario.vue"),
    meta: { title: "Perfil de Usuario" },
  },
];

const router = createRouter({
  history: createWebHistory(),
  routes,
});

// Actualizar título de la página
router.beforeEach((to, from, next) => {
  document.title = to.meta.title
    ? `${to.meta.title} - LecturasApp`
    : "LecturasApp";
  next();
});

export default router;
