const express = require("express");
const cors = require("cors");
const dotenv = require("dotenv");

const app = require("./app");
const mongoose = require("mongoose");

dotenv.config();

app.listen(process.env.PORT,function()
{
    console.log("CONECTADO AL PUERTO 5000")
});

const connection = mongoose.connect(process.env.URI,{
    dbName:process.env.BBDD
});

connection
    .then(function(){
        console.log("CONECTANDO A LA BBDD");
    })
    .catch(function(error){
        console.log("NO SE PUDO REALIZAR LA CONEXIÓN- ERROR: "+error)
    })