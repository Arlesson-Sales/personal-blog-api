import usersController from "../controllers/users.controller.ts"
import { Router } from "express";

/** Rotas para ações do usuário como cadastro, login, realização de novo post etc... */
const router: Router = Router({ strict: false });

router.get("/users", usersController.index);
router.post("/signup", usersController.signup);
router.post("/signin", usersController.signin);

export default router;