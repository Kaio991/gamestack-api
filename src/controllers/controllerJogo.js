import jogos from "../models/modelJogos.js";

class Jogos {
   static cadastrarJogo  = async(req,res,next)=> {
    try {

    const jogoCadastrado = await new jogos(req.body)
    await jogoCadastrado.save()

    return res.status(200).json({message: "jogo cadastrado com sucesso"})

    } catch (error) {
          next(error)
        }
   }

   static listarJogos = async (req,res,next) => {
    
    try {
        const jogosListados = await jogos.find()
        if (jogosListados.length === 0) {
            return res.status(404).json({message:"nenhum jogo listado"})
        }
        return res.status(200).json({jogosListados})
    } catch (error) {
        next(error)
    }

   }

   static atualizarGame = async (req,res,next) => {

    try {

    const {id} = req.params
    

    if (!id) {
        return res.status(400).json({message: "por favor coloque o id na url"})
    }

    const jogoAtualizado = await jogos.findByIdAndUpdate(id, req.body,{new: true});

    return res.status(200).json({message: "jogo atualizado com sucesso"})

    } catch (error) {
        next(error)
    }
   }

   static deletarGame = async (req,res,next) => {
    
    try {
        const {id} = req.params

        if (!id) {
            return res.status(400).json({message: "por favor coloque o id na url"})
        }

        const jogoDeletado = await jogos.findByIdAndDelete(id)

        return res.status(200).json({message: "jogo deletado com sucesso por favor acesse a url http://localhost:/3000/Games/listar"})

    } catch (error) {
        next(error)
    }

   }

   static pegarJogoPorNome = async (req,res,next) => {
    try {
        const {titulo} = req.query
        if (!titulo) {
            return res.status(401).json({message: "titulo na url por favor"})
        }
        const jogoEncontrado = await jogos.find(
            {
                titulo:{$regex: titulo, $options: 'i'}
            }
        )
        if (jogoEncontrado.length === 0) {
            return res.status(401).json({message:"jogo nao encontrado"})
        }

        return res.status(200).json(
            {
                message:"jogo encontrado",
                dados: jogoEncontrado
            }
        )
    } catch (error) {
        next(error)
    }
   }
   static rankinJogo = async (req,res,next) => {
    
    try {
        const jogoPorRanking = await jogos.find().sort({nota: -1})

        if (!jogoPorRanking) {
            return res.status(401).json({message: "jogo nenhum listado"})
        }
        return res.status(200).json(
            {
                jogoPorRanking
            }
        )
    } catch (error) {
        next(error)
     }
   }
}

export default Jogos