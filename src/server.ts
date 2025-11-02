import express, { type Express, type Request, type Response } from "express";
import connection from "./database/connection.ts";
import usersRoutes from "./routers/users-routes.ts"

const server: Express = express();

server.use(express.json());
server.use(usersRoutes);

server.get("/", (request: Request, response: Response): void => {
    response.status(200).json({ message: "everything ok!" });
});

server.listen(process.env.PORT, (error: Error | undefined): void => {
    if (!error)
    {
        console.log("> Server is online");
        connection();
        return;
    }
    console.error(error);
});