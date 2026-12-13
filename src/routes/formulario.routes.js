import { Router } from "express";
import { enviarDatos } from "../controllers/form.controller.js";

const router = Router();

router.post("/", enviarDatos)

export default router;