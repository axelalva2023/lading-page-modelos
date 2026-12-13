import { Schema, model } from "mongoose";

const formuSchema = new Schema({
    nombre: String,
    apellido: String,
    correo: String,
    producto: String
})

export const formuModel = model("formuNuevo", formuSchema);