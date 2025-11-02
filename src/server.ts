import express, { type Express, type Request, type Response } from "express";
import connection from "./database/connection.ts";

const server: Express = express();

//Definindo middleware para formato json.
server.use(express.json());

server.get("/", (request: Request, response: Response): void => {
    response.status(200).json({ message: "everything ok!" });
});

connection();
server.listen(process.env.PORT, (error: Error | undefined): void => {
    if (!error)
    {
        console.log("> Server is online");
        return;
    }
    console.error(error);
});