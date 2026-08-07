import { Router } from "express";
import authRoutes from "../modules/auth/auth.route";
import issueRoutes from "../modules/issue/issue.route";



const router = Router();

router.use("/auth", authRoutes);
router.use("/issues", issueRoutes);

export default router;