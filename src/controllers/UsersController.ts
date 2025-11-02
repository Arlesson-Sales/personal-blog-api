import UserModel from "../database/schemas/User.ts";
import { type Request, type Response } from "express";
import { validateNewUser, type UserData, type ValidationResponse } from "../validators/UserRegistration.ts";

class UsersController
{
    async index(request: Request, response: Response): Promise<void>
    {
        try
        {
            const allUsers = await UserModel.find({});
            response.status(200).json(allUsers);
        }
        catch (erro: any)
        {
            const errorMessage: string = erro.message;
            response.status(500).json({ message: errorMessage });
            console.log(errorMessage);
        }
    }

    ////////////////////////////////////////////////////////////////////////
    // MÉTODOS DE ROTAS
    ////////////////////////////////////////////////////////////////////////

    async registration(request: Request, response: Response): Promise<void>
    {
        const { name, email, password }: UserData = request.body;
        const validatorResponse: ValidationResponse = await validateNewUser({ name, email, password });

        if (validatorResponse.ok)
        {
            await UserModel.create({ name, email, password, posts: [] });
            response.status(201).json({ message: "usuário cadastrado com sucesso" });
            return;
        }
        response.status(400).json({ message: validatorResponse.message });
    }
};

export default new UsersController();