import UserModel from "../database/schemas/User.ts"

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
export function validatePassword(password: string): ValidationResponse
{
    if (!/[A-Za-z\d@$!%*?&]{8,}$/.test(password)) return { ok: false, message: "a senha deve conter no minimo 8 characteres" };
    if (!/(?=.*[a-z])/.test(password))            return { ok: false, message: "a senha deve possuir letras minusculas" };
    if (!/(?=.*[A-Z])/.test(password))            return { ok: false, message: "a senha deve possuir letras maiusculas" };
    if (!/(?=.*\d)/.test(password))               return { ok: false, message: "a senha deve conter números" };

    return { ok: true, message: "senha valida" };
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
export async function validateNewUser(userData: UserData): Promise<ValidationResponse>
{
    if (!validateEmail(userData.email))                     return { ok: false, message: "o email não está num formato valido" };
    if (await UserModel.findOne({ name: userData.name }))   return { ok: false, message: "o nome de usuário já esta sendo usado." };
    if (await UserModel.findOne({ email: userData.email })) return { ok: false, message: "o email já está sendo usado" };
    return validatePassword(userData.password);
}