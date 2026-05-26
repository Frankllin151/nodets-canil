import express from "express";
import dotenv from "dotenv";
import mustache from "mustache-express";
import path from "path";
import { fileURLToPath } from "url";

import router from "./routes/index.js";

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const server = express();

server.set("view engine", "mustache");
server.set("views", path.join(__dirname, "views"));
server.engine("mustache", mustache());

server.use(express.static(path.join(__dirname, "../public")));

server.use(router);
server.use((req,res) =>{
    res.send("404 - Página não encontrada");
})

server.listen(process.env.PORT, () => {
    console.log(`Servidor rodando na porta ${process.env.PORT}`);
});