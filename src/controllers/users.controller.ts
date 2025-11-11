import bcrypt from "bcrypt"
import jwt, { type Secret } from "jsonwebtoken";
import UserModel from "../models/User.model.ts";
import { type Request, type Response } from "express";
import { validateSignin } from "../validators/signin.validator.ts";
import { validateSignup, type UserData } from "../validators/signup.validator.ts";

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
            const length: number = Number(request.query.length) || 10;
            const allUsers = await UserModel.find({}, "name email").limit(length);
            response.status(200).json(allUsers);
        }
        catch (error: any)
        {
            const errorMessage: string = error.message;
            response.status(500).json({ message: errorMessage });
            console.log(`> ${errorMessage}`);
        }
    }

    /**
     * Método de rota post para cadastro de um novo usuário no sistema.
     * @param request Referência ao objeto de requisição http.
     * @param response Refêrencia ao objeto resposta http.
     */
    public async signup(request: Request, response: Response): Promise<void>
    {
        try
        {
            const { name, email, password }: UserData = request.body;
    
            if (await validateSignup({ name, email, password }))
            {
                const hash: string = await bcrypt.hash(password, 13);
                await UserModel.create({ name, email, hash, posts: [] });
                response.status(201).json({ message: "User successfully registered." });
                return;
            }
        }
        catch (error: any)
        {
            const errorMessage: string = error.message;
            response.status(400).json({ message: errorMessage });
            console.log(`> ${errorMessage}`);
        }
    }

    /**
     * Método de rota post para que o usuário possa realizar o login.
     * @param request Referência ao objeto de requisição http.
     * @param response Refêrencia ao objeto resposta http.
     */
    public async signin(request: Request, response: Response): Promise<void>
    {
        try
        {
            const { name, email, password }: UserData = request.body;
    
            if (await validateSignin({ name, email, password }))
            {
                const user = await UserModel.findOne({ name });
                const payload: object | undefined = { name: user?.name };
                const secret: Secret = process.env.JWT_SECRET as Secret;
                const token: string = jwt.sign(payload, secret, { expiresIn: "24h" });
    
                response.status(200).json({ message: "Login successful.", token });
                return;
            }
        }
        catch (error: any)
        {
            const errorMessage: string = error.message;
            response.status(400).json({ message: errorMessage });
            console.log(`> ${errorMessage}`);
        }
    }
};

export default new UsersController();