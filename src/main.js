import express from "express";
import cors from "cors";
import handlebars from "express-handlebars"
import __dirname from "./utils.js"
import formuRouter from "./routes/formulario.routes.js"
import mongoose from "mongoose";
import dotenv from "dotenv";

const servidor = express();
dotenv.config();

const httpServer = servidor.listen(process.env.PORT, () => console.log("Servidor corriendo en el puerto 3000")); mongoose.connect(process.env.MONGO_URI, {dbName: "formuNuevo"}).then(console.log("Conectado a MONGO"));

servidor.use(express.json());
servidor.use(cors());


servidor.engine("handlebars", handlebars.engine({
    defaultLayout: "main",
    layoutsDir: __dirname + "/views/layout"
}))
servidor.set("view engine", "handlebars")
servidor.set("views", __dirname + "/views")

servidor.use(express.static(__dirname + "/../public")); 

servidor.use("/formulario", formuRouter)
