import { type UserData } from "./signup.validator.ts";
import UserModel from "../models/User.model.ts";
import bcrypt from "bcrypt";

/**
 * Recebe como argumento um objeto com os dados do usuário que deseja logar verificando se são validos.
 * @param userData Referência ao objeto de dados do usuário.
 */
export async function validateSignin(userData: UserData): Promise<boolean>
{
    const user = await UserModel.findOne({ name: userData.name });

    if (!user || user.email !== userData.email)              throw new Error("Incorrect username or email address.");
    if (!await bcrypt.compare(userData.password, user.hash)) throw new Error("Incorrect password");
    return true;
}