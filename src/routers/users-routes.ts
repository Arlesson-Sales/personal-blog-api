import usersController from "../controllers/UsersController.ts"
import { Router } from "express";

/** Rotas para ações do usuário como cadastro, login, realização de novo post etc... */
const router: Router = Router();

router.get("/users", usersController.index);
router.post("/registration", usersController.registration);

export default router;