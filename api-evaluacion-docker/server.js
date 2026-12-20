const express = require('express');
const app = express();

app.get("/", (req, res) => {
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
})