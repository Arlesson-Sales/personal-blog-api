import usersController from "../controllers/UsersController.ts"
import { Router } from "express";

const router: Router = Router();

router.get("/users", usersController.index);

export default router;