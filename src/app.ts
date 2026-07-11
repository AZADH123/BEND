import express from "express";

import employeeRoutes from "./routes/employeeRoutes";

const app = express();

app.use(express.json());

app.get("/", (req, res) => {

    res.send("Server Running");

});

app.use("/employees", employeeRoutes);

export default app;