import dotenv from "dotenv";
import app from "./app";
import pool from "./config/db";

dotenv.config();

const PORT = Number(process.env.PORT) || 3000;

const startServer = async () => {

    try {

        await pool.query("SELECT NOW()");

        console.log("PostgreSQL Connected");

        app.listen(PORT, () => {

            console.log(`Server Running on Port ${PORT}`);

        });

    } catch (error) {

        console.log(error);

    }

};

startServer();
