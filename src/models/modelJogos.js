import mongoose from "mongoose";

const jogosSchema = new mongoose.Schema(
    {
        titulo: {
            type: String,
            required: true
        },

        plataforma: [{
            type: String,
            required: true,
            trim:true,
            enum: {
            values: ['PC', 'PS5', 'PS4', 'Xbox', 'Switch', 'Mobile'],
            message: '{VALUE} não é uma plataforma válida'
        }
        }],

        status: {
            type: String,
            required: true
        },

        genero: {
            type: String,
            required: true
        },

        nota: {
            type: Number,
            min:[0, "a nota minima e 0"],
            max:[10, "a nota maxima e 10"],
            required: true
        },

        comentario: {
            type: String,
            required: true
        }
    },
    {timestamps:true}
);

const jogos = mongoose.model("Jogo",jogosSchema)

export default jogos;