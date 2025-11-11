import UserModel from "../models/User.model.ts"

/** Dados de um usuário para validação. */
export interface UserData
{
    name: string;
    email: string;
    password: string;
};

/** Estrutura de dado para representar a resposta de uma validação. */
export interface ValidationResponse
{
    /** Indica se a validação foi aprovada ou não. */
    ok: boolean,
    /** Texto que informa com detalhes o que ocorreu. */
    message?: string,
}

/**
 * Faz a validação se a string passada esta no formato de senha espeficificado na definição da função, oito caracteres, números, letras minusculas e menusculas.
 * @param password Texto contento a senha passada.
 */
export function validatePassword(password: string): boolean
{
    if (!/[A-Za-z\d@$!%*?&]{8,}$/.test(password)) throw new Error("password must contain at least 8 characters.");
    if (!/(?=.*[a-z])/.test(password))            throw new Error("password must contain lowercase letters.");
    if (!/(?=.*[A-Z])/.test(password))            throw new Error("password must contain uppercase letters.");
    if (!/(?=.*\d)/.test(password))               throw new Error("password must contain numbers.");
    return true;
}

/**
 * Faz a verificação se a string passada como argumento está no formato correto de um email.
 * @param email Texto contento o email passado.
 */
export function validateEmail(email: string): boolean
{
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

/**
 * Recebe como argumento um objeto contento os dados do usuário que deseja se cadastrar, com isso faz a validação de cada um deles retornando um objeto informando se a validação ocorreu com sucesso ou não.
 * @param userData Referência ao objeto de dados do usuário.
 */
export async function validateSignup(userData: UserData): Promise<boolean>
{
    validatePassword(userData.password); //Validando a senha.

    if (!validateEmail(userData.email))                     throw new Error("email is not in a valid format.");
    if (await UserModel.findOne({ name: userData.name }))   throw new Error("username is already in use.");
    if (await UserModel.findOne({ email: userData.email })) throw new Error("email is already in use.");
    return true;
}