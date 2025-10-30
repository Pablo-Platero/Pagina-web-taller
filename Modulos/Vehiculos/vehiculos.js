//Importacion de los paquetes
const express = require("express");
const http = require("http");
const mysql = require("mysql");
const cors = require(`cors`);

const { listarTodosLosVehiculos,BuscarVehiculo,AgregarVehiculo,EliminarVehiculo,ActualizarVehiculo  } = require("./vehiculosBD");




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


app.post("/listarVehiculos",(req,res) => {
    listarTodosLosVehiculos(req,res);
});

app.post("/BuscarVehiculo",(req,res) => {
    BuscarVehiculo(req,res);
});

app.post("/AgregarVehiculo",(req,res) => {
    AgregarVehiculo(req,res);
});

app.post("/EliminarVehiuclo",(req,res) => {
    EliminarVehiculo(req,res);
}); 


app.post("/ActualizarVehiculo",(req,res) => {
    ActualizarVehiculo(req,res);
}); 


