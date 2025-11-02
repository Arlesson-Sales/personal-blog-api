import bcrypt from "bcrypt"
import UserModel from "../database/schemas/User.ts";
import { type Request, type Response } from "express";
import { validateNewUser, type UserData, type ValidationResponse } from "../validators/UserRegistration.ts";

class UsersController
{
    /**
     * Método de rota para listar todos os usuários cadastrados no sistema
     * @param request Referência ao objeto de requisição http.
     * @param response Refêrencia ao objeto resposta http.
     */
    public async index(request: Request, response: Response): Promise<void>
    {
        try
        {
            const length: number = Number(request.query.length) ?? 10;
            const allUsers = await UserModel.find({}, "name email posts").limit(length);
            response.status(200).json(allUsers);
        }
        catch (erro: any)
        {
            const errorMessage: string = erro.message;
            response.status(500).json({ message: errorMessage });
            console.log(errorMessage);
        }
    }

    /**
     * Método de rota post para cadastro de um novo usuário no sistema.
     * @param request Referência ao objeto de requisição http.
     * @param response Refêrencia ao objeto resposta http.
     */
    public async registration(request: Request, response: Response): Promise<void>
    {
        const { name, email, password }: UserData = request.body;
        const validatorResponse: ValidationResponse = await validateNewUser({ name, email, password });

        if (validatorResponse.ok)
        {
            const hash: string = await bcrypt.hash(password, 13);
            await UserModel.create({ name, email, hash, posts: [] });
            response.status(201).json({ message: "usuário cadastrado com sucesso" });
            return;
        }
        response.status(400).json({ message: validatorResponse.message });
    }
};

export default new UsersController();