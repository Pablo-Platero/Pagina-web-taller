//Importacion de los paquetes
const express = require("express");
const http = require("http");
const mysql = require("mysql");
const cors = require(`cors`);

const { listarTodosLosServicios,BuscarIdServicio,AgregarServicio,EliminarServicio,ActualizarServicio   } = require("./serviciosBD");




//Creacion de una instancia de express
const app = express();

//vamos a indicarle al API  que estara escuchando en el puerto 3000
const PORT = process.env.PORT || 3000;

//middleware para tener el acceso a las respuestas y peticiones del consumo
app.use(express.json());
app.use(cors({
    origin: `*`
}));

app.use(express.urlencoded({extended:true}));


//empezamos a crear las rutas
app.get("/estado_api",(req,res) => {

    res.json(
        {
            estado: true,
            mensaje: "El servidor esta online"
        }
    )
})


app.post("/listarServicios",(req,res) => {
    listarTodosLosServicios(req,res);
});

app.post("/BuscarServicio",(req,res) => {
    BuscarIdServicio(req,res);
});

app.post("/AgregarServicio",(req,res) => {
    AgregarServicio(req,res);
});

app.post("/EliminarServicio",(req,res) => {
    EliminarServicio(req,res);
}); 


app.post("/ActualizarServicio",(req,res) => {
    ActualizarServicio(req,res);
}); 


