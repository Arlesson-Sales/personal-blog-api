import express, { type Express, type Request, type Response } from "express";

const server: Express = express();

//Definindo middleware para formato json.
server.use(express.json());

server.get("/", (request: Request, response: Response) => {
    response.status(200).json({ message: "everything ok!" });
});

server.listen(8888, () => console.log("Server is online"));