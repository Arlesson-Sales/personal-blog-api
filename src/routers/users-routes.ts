import usersController from "../controllers/UsersController.ts"
import { Router } from "express";

const router: Router = Router();

router.get("/users", usersController.index);
router.post("/registration", usersController.registration);

export default router;