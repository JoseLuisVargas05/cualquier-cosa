const mongoose = require("mongoose");

const PersonajeSchema = new mongoose.Schema(
    {
        nombre:{

             type:String,
             requiered:true,
        },
        
        clase:{
            type:String,
            enum: ["Mago","Guerrero","Arquero","Explorador"],
            requiered:true
        },

        healthPoints:{
            type:Number

        },

        mana:{
            type:Number

        },

        velocidad:{
            type:Number

        },

        fuerza:{
            type:Number


        },
        
        habilidades:{

            type:[String]

        },




    },{collection:"personajes"}
);
module.exports = mongoose.model("Personaje",PersonajeSchema)