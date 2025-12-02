import { Router } from "express";
import usuarioRoute from "./usuario.js";
import lecturasRoute from "./lecturas.js";

const router = Router();

// Rutas de usuarios
router.use("/usuario", usuarioRoute);

// Rutas de lecturas
router.use("/lecturas", lecturasRoute);

export default router;
