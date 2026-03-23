import mongoose from "mongoose";

const db = mongoose.connect(process.env.DB_CONNECTION)
.then(()=>{
    console.log("servidor conectado com banco de dados");
})
.catch((error)=>{
    console.log("erro ao se conectar no banco de dados" + error);
});

export default db