const express = require("express");
const router = express.Router();
const personajesControllers = require("../../controlers/PersonajesControllers")


router
    .get("/",personajesControllers.getAllPersonajes)
    .get("/clase",personajesControllers.getPersonajeClase)


module.exports=router;


