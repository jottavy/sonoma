import { Router } from "express";
import { register, login, myProfile } from "../controllers/authController.js";
import { auth } from "../middlewares/auth.js";

const router = Router();

router.post("/register", register);
router.post("/login", login);
router.get("/myprofile", auth, myProfile);

export default router;
