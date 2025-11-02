import UserModel from "../database/schemas/User.ts"

export interface UserData
{
    name: string;
    email: string;
    password: string;
};

export interface ValidationResponse
{
    ok: boolean,
    message?: string,
}

export function validatePassword(password: string): ValidationResponse
{
    if (!/[A-Za-z\d@$!%*?&]{8,}$/.test(password)) return { ok: false, message: "a senha deve conter no minimo 8 characteres" };
    if (!/(?=.*[a-z])/.test(password))            return { ok: false, message: "a senha deve possuir letras minusculas" };
    if (!/(?=.*[A-Z])/.test(password))            return { ok: false, message: "a senha deve possuir letras maiusculas" };
    if (!/(?=.*\d)/.test(password))               return { ok: false, message: "a senha deve conter números" };

    return { ok: true, message: "senha valida" };
}

export function validateEmail(email: string): boolean
{
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

export async function validateNewUser(userData: UserData): Promise<ValidationResponse>
{
    if (!validateEmail(userData.email))                     return { ok: false, message: "o email não está num formato valido" };
    if (await UserModel.findOne({ name: userData.name }))   return { ok: false, message: "o nome de usuário já esta sendo usado." };
    if (await UserModel.findOne({ email: userData.email })) return { ok: false, message: "o email já está sendo usado" };
    return validatePassword(userData.password);
}