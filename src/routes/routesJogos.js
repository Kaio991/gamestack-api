import express from "express";
import Jogos from "../controllers/controllerJogo.js";



const Router = express.Router();

Router.post("/Games/cadastrar", Jogos.cadastrarJogo)
Router.get("/Games/listar", Jogos.listarJogos)
Router.get("/Games/procurarPorNome", Jogos.pegarJogoPorNome)
Router.get("/Games/ranking", Jogos.rankinJogo)
Router.put("/Games/atualizar/:id", Jogos.atualizarGame)
Router.delete("/Games/deletar/:id", Jogos.deletarGame)

export default Router