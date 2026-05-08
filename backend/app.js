const express = require("express");
const cors = require("cors");
const dotenv = require("dotenv");
const perosonajeRouter = require("./v1/routes/personajesRoutes");

dotenv.config();

const app = express();

app.use(express.json());
app.use(express.urlencoded({extended:true}));

app.use("/api/v1/personajes",perosonajeRouter);

module.exports = app;