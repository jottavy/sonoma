import { Router } from "express";
import healthRoute from "./healthRoute.js";

const router = Router();

router.get("/health", (req, res) => {
  res.json({ status: "ok" });
});

router.use("/health", healthRoute);

export default router;
