// associer une URL et une méthode à un controller

import { Router } from "express";
import {
  getDatabaseHealth,
  getDatabaseTime,
} from "../controllers/healthController.js";

const router = Router();

router.get("/db", getDatabaseHealth);
router.get("/time", getDatabaseTime);

export default router;
