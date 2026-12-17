import { Router } from "express";
import {
  register,
  login,
  myProfile,
  logout,
} from "../controllers/authController.js";
import { auth } from "../middlewares/auth.js";

const router = Router();

router.post("/register", register);
router.post("/login", login);
router.get("/myprofile", auth, myProfile);
router.post("/logout", logout);

export default router;
