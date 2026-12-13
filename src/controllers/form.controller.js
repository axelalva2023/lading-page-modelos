import {formuModel} from "../model/formuModel.js"

export const enviarDatos = async (req, res) => {
    const cuerpo = req.body
    res.json(await formuModel.insertOne(cuerpo))
}