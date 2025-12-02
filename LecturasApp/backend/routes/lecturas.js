import { Router } from "express";
import {
  deleteLectura,
  getLectura,
  postLectura,
  putLectura,
} from "../controllers/lecturas.js";

const router = new Router();

router.get("/", getLectura);
router.post("/", postLectura);
router.put("/:id", putLectura);
router.delete("/:id", deleteLectura);

export default router;
