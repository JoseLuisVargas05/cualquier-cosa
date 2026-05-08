const mongoose = require ("mongoose");
require("../models/PersonajeSchema");

const Personaje = mongoose.model("Personaje");

const getAllPersonajes = async function(){
    const personajes = await Personaje.find();
    return personajes;
}

const getPersonajeClase = async function(clase){

    
    if(clase){
        const personajes = await Personaje.find({"clase":clase});
        return personajes;
    }
}

module.exports={
    getAllPersonajes,
    getPersonajeClase
};
