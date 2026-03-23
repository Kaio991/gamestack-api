import "dotenv/config"
import express from "express";
import db from "./src/db/db.js";
import Router from "./src/routes/routesJogos.js";
import manipuladorDeErros from "./src/middlewares/manipuladorDeErros.js";

const app = express();
app.use(express.json())


app.use(Router)
app.use(manipuladorDeErros)

const porta = 3000
app.listen(porta,()=>{
    console.log("servidor rodando!");
});
