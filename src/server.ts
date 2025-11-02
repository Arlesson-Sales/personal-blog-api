import express, { type Express, type Request, type Response } from "express";
import connection from "./database/connection.ts";
import usersRoutes from "./routers/users-routes.ts"

const server: Express = express();

server.use(express.urlencoded({ extended: true }));
server.use(express.json());
server.use(usersRoutes);

server.listen(process.env.PORT, (error: Error | undefined): void => {
    if (!error)
    {
        console.log("> Server is online");
        connection();
        return;
    }
    console.error(error);
});