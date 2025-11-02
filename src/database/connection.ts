import mongoose from "mongoose";

export default async function connection(): Promise<void>
{
    try
    {
        const databaseKey: string | undefined = process.env.DATABASE_KEY;
        if (!databaseKey)
            throw new Error("Key for the database is not available");

        await mongoose.connect(databaseKey);
        console.log("> database connection established");
    }
    catch(erro: any) {
        console.error(`> error connecting to the database: ${erro.message}`);
    }
}