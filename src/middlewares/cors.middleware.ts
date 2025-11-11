import { type Request, type Response, type NextFunction } from "express";

/**
 * Função middeware para aplicar os cabeçalhos de cors para os navegadores.
 * @param request Referência ao objeto de requisição http.
 * @param response Refêrencia ao objeto resposta http.
 * @param next Função para passar para o próximo middleware.
 */
export function corsMiddleware(request: Request, response: Response, next: NextFunction): void | Response
{
    response.setHeader("Access-Control-Allow-Origin", "http://localhost:8888");
    response.setHeader("Access-Control-Allow-Methods", "GET, POST, DELETE, PUT, OPTIONS");
    response.setHeader("Access-Control-Allow-Headers", "Content-Type, Authorization, Set-Cookie")

    if (request.method === "OPTIONS") return response.status(200);
    next();
}