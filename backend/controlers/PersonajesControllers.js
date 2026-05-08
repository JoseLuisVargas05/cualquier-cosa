const personajesServices = require("../services/PersonajesServices");

const getAllPersonajes = async function(req,res){

    try{
        const personajes =await personajesServices.getAllPersonajes();

        res.status(200).json({
            message:"Personajes obtenidos de forma correcta",
            data:personajes
        })
    }

    catch(error){
        res.status(400).json({
            message:"Error al obtener los personajes",
            error:error.message
        })
    }

}

const getPersonajeClase = async function(rec, res) {
    
    const filtro = rec.query.clase;

    try{
        const personajes = await personajesServices.getPersonajeClase(filtro);
            res.status(200).json({
            message:"Personajes obtenidos de forma correcta",
            data:personajes
            })
    }

    catch(error){
            res.status(400).json({
            message:"Error al obtener los personajes",
            error:error.message
        })
    }

}

module.exports ={
    getAllPersonajes,
    getPersonajeClase
}