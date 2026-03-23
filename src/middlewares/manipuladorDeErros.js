import mongoose from "mongoose";

function manipuladorDeErros(erro,req,res,next) {
    if (erro instanceof mongoose.Error.CastError) {
        return res.status(400).json({message: "um ou mais dados inseridos invalidos"})
    }

    if (erro instanceof mongoose.Error.ValidationError) {
        const menssagem = Object.values(erro.errors).map(err=>err.message)
        return res.status(400).json({message: "erro de validacao:", erro: menssagem})
    }

     res.status(500).json(
        {
            message: "erro interno do servidor", erro: erro.message
        }
    )
}

export default manipuladorDeErros