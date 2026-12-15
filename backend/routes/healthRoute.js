// associer une URL et une méthode à un controller

import { Router } from "express";
import { getDatabaseHealth } from "../controllers/healthController.js";

const router = Router();

router.get("/db", getDatabaseHealth);

export default router;
