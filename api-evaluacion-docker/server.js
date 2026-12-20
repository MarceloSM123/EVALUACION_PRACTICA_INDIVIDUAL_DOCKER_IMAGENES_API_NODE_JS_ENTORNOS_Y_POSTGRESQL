const express = require('express');
const app = express();
require('dotenv').config();

const PORT= process.env.PORT || 3000;
const ENTORNO= process.env.ENTORNO || 'Sin entorno definido';

app.get("/", (req, res) => {
    res.json({
        PORT: PORT,
        ENTORNO: ENTORNO
    })
})

app.listen(3000, () => {
    console.log("Server esta activo en el puerto 3000")
})

/* app.get("/", (req, res) => {
    res.json({
        message: "Inventario Express",
        descripcion: "API de evaluación Docker"
    })
})
app.get("/estado", (req, res) => {
    res.json({
        activo: true,
        servicio: "inventario"
    })
})
app.listen(3000, () => {
    console.log("Server esta activo en el puerto 3000")
}*/
