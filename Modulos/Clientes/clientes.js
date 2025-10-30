//Importacion de los paquetes
const express = require("express");
const http = require("http");
const mysql = require("mysql");
const cors = require(`cors`);

const { listarTodosLosClientes,BuscarCliente,AgregarClientes,EliminarCliente,ActualizarClientes  } = require("./clientesBD");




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

app.post("/listarClientes",(req,res) => {
    listarTodosLosClientes(req,res);
});

app.post("/BuscarClientes",(req,res) => {
    BuscarIdServicio(req,res);
});

app.post("/AgregarClientes",(req,res) => {
    AgregarClientes(req,res);
});

app.post("/EliminarClientes",(req,res) => {
    EliminarCliente(req,res);
}); 


app.post("/ActualizarClientes",(req,res) => {
    ActualizarClientes(req,res);
}); 
