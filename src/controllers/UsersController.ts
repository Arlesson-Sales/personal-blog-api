import UserModel, { type User } from "../database/schemas/User.ts";
import { type Request, type Response } from "express";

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
            const erro_message: string = erro.message;
            response.status(500).json({ message: erro_message });
            console.log(erro_message);
        }
    }
};

export default new UsersController();