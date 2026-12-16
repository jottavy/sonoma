import { Router } from "express";
import healthRoute from "./healthRoute.js";
import authRoute from "./authRoute.js";

const router = Router();

router.get("/health", (req, res) => {
  res.json({ status: "ok" });
});

router.use("/health", healthRoute);
router.use("/auth", authRoute);

export default router;
