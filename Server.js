//Importacion de los paquetes
const express = require("express");
const http = require("http");
const mysql = require("mysql");
const cors = require(`cors`);

const { IniciarSesion} = require("./Modulos/Login/LoginBD");

const {listarTodosLosServicios,BuscarIdServicio,AgregarServicio,EliminarServicio,ActualizarServicios}= require("./Modulos/Servicios/serviciosBD")
const {listarTodosLosVehiculos,BuscarVehiculo,AgregarVehiculo,EliminarVehiculoo,ActualizarVehiculos} = require("./Modulos/Vehiculos/vehiculosBD");
const {listarTodosLosClientes,BuscarCustomer,AgregarClientes,EliminarCliente,ActualizarCliente} = require("./Modulos/Clientes/clientesBD")
const {listarTodasLasFacturas,AgregarFactura,BuscarFactura}=require("./Modulos/Ventas/ventasBD");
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


/**
 * @api {POST} /listarCategorias muestra todas las categorias ya registradas
 * @apiName listarCategorias
 * @apiGroup Categorias
 * @apiDescription Muestra todas las categorias con su id y su nombre
 *  @apiSuccess {Boolean} estado indica el estado de la operacion
 * @apiSuccess {Object} data json muestra todas las categorias 
 * @apiError {Boolean} estado indica el estado de la operacion
 * @apiError {String} mensaje texto que contiene el error
 * 
 * 
 * @apiSuccessExample {json}
 * 
    "estado": true,
    "data": [
        {
            "IDCategory": 2,
            "NameCategory": "lavado"
        },
        {
            "IDCategory": 3,
            "NameCategory": "Frenos y suspensiones"
        },
        {
            "IDCategory": 4,
            "NameCategory": "Accesorios"
        },
        {
            "IDCategory": 5,
            "NameCategory": "Accesorios interiores"
        },
        {
            "IDCategory": 6,
            "NameCategory": "Sistemas de escape"
        },
        {
            "IDCategory": 7,
            "NameCategory": "Iluminacion "
        },
        {
            "IDCategory": 8,
            "NameCategory": "Electrónica y audio"
        },
        {
            "IDCategory": 9,
            "NameCategory": "Herramientas y equipos de taller"
        }
  
    ]
}
 */
app.post("/listarCategorias",(req,res) => {
      listarTodasLasCategorias(req,res);
});
/**
 * @api {POST} /filtrarCategorias Filtra categorias por la id
 * @apiName filtrarCategorias
 * @apiGroup Categorias
 * @apiDescripion filtra el listado de categorias para mostrar con su id
 * @apiParam {Number} IDCategoria_p Parametro para buscar categoria
 * @apiSuccess {Boolean} estado indica el estado de la operacion
 * @apiSuccess {Object} data json con toda las categorias filtradas
 * @apiError {Boolean} estado indica el estado de la operacion
 * @apiError {String} mensaje texto que contiene  el error 
 * 
 * 
 * @apiParamExample
 *       {
 *            IDCategoria_p : 18
 *       }
 * 
 * @apiSuccessExample {json}
 * 
 * {
    "estado": true,
    "data": [
        {
            "IDCategory": 18,
            "NameCategory": "Sistemas eléctricos"
        }
    ]
}
 * 
 */ 
app.post("/filtrarCategorias",(req,res) => {
    consultarIdCategoria(req,res);
});


app.post("/AgregarCategoria",(req,res) => {
    AgregarCategoria(req,res);
})

app.post("/EliminarCategoria",(req,res) => {
    EliminarCategoria(req,res);
})

/**
 * @api {POST} /usuario verifica si el usuario existe
 * @apiName usuario
 * @apiGroup usuario
 * @apiDescripion verifica la existencia del usuario
 * @apiParam {Number} Usuario_n,Contrasennia_n Parametros para verificar la contraseña y el usuario
 * 
 * @apiSuccess {Boolean} estado indica el estado de la operacion
 * @apiSuccess {Object} data json con toda las categorias filtradas
 * @apiError {Boolean} estado indica el estado de la operacion
 * @apiError {String} mensaje texto que contiene  el error 
 * 
 * 
 * @apiParamExample
 *       {
 *            Usuario_n : as
 *            Contrasennia_n : 123
 *       }
 * 
 * @apiSuccessExample {json}
 * 
 * {
    "estado": true,
    "data": [
        {
            "Usuario_n": as,
            "Contrasennia_n": "123"
        }
    ]
}
 * 
 */ 
app.post("/usuario",(req,res) => {
    IniciarSesion(req,res);
});

/**
 * @api {POST} /listarServicios muestra todos los servicios registrados
 * @apiName listarServicios
 * @apiGroup Servicios
 * @apiDescripion Lista todos los servicios registrados
 * 
 * 
 * @apiSuccess {Boolean} estado indica el estado de la operacion
 * @apiSuccess {Object} data json con toda las categorias filtradas
 * @apiError {Boolean} estado indica el estado de la operacion
 * @apiError {String} mensaje texto que contiene  el error 
 * 
 * 
 * @apiParamExample
 *       {
 *          IDservices: 1,
            name_service: "Servicio de diagnóstico de problemas en transmisiones manuales y automáticas.",
            IDEspecialidad: 1,
            precio: 2000
 *       }
 * 
 * @apiSuccessExample {json}
 * 
 * {
   "estado": true,
    "data": [
        {
            "IDservices": 1,
            "name_service": "Servicio de diagnóstico de problemas en transmisiones manuales y automáticas.",
            "IDEspecialidad": 1,
            "precio": 2000
        }

         {
            "IDservices": 2,
            "name_service": "Reparación y reemplazo de componentes de transmisión.",
            "IDEspecialidad": 1,
            "precio": 5000
        },
        {
            "IDservices": 3,
            "name_service": "Mantenimiento preventivo de transmisiones.",
            "IDEspecialidad": 1,
            "precio": 2500
        },
        {
            "IDservices": 4,
            "name_service": "Cambio de bateria",
            "IDEspecialidad": 2,
            "precio": 2500
        },
}
 * 
 */ 

app.post("/listarServicios",(req,res) => {
    listarTodosLosServicios(req,res);
});

/**
 * @api {POST} /BuscarServicio busca servicios por el id
 * @apiName BuscarServicio
 * @apiGroup Servicios
 * @apiDescripion filtra el listado de Servicios para mostrar con su id
 * @apiParam {Number} IDServicio_p Parametro para buscar Servicio
 * @apiSuccess {Boolean} estado indica el estado de la operacion
 * @apiSuccess {Object} data json con todos los servicios buscados
 * @apiError {Boolean} estado indica el estado de la operacion
 * @apiError {String} mensaje texto que contiene  el error 
 * 
 * 
 * @apiParamExample
 *       {
 *            IDServicio_p : 18
 *       }
 * 
 * @apiSuccessExample {json}
 * 
 * {
     "estado": true,
    "data": [
        {
            "IDservices": 1,
            "name_service": "Servicio de diagnóstico de problemas en transmisiones manuales y automáticas.",
            "IDEspecialidad": 1,
            "precio": 2000
        },
}
 * 
 */ 

app.post("/BuscarServicio",(req,res) => {
    BuscarIdServicio(req,res);
});

/**
 * @api {POST} /AgregarServicio agrega un servicio nuevo
 * @apiName AgregarServicio
 * @apiGroup Servicios
 * @apiDescripion Agrega el servicio con los datos requeridos
 * @apiParam {Number,String,Number,Number} IDServicios_p,NombreServicios_p,IDEspecialidad_p,Precio_p Parametro para buscar Servicio
 * @apiSuccess {Boolean} estado indica el estado de la operacion
 * @apiSuccess {Object} data json con todos los servicios Agregados
 * @apiError {Boolean} estado indica el estado de la operacion
 * @apiError {String} mensaje texto que contiene  el error 
 * 
 * 
 * @apiParamExample
 *       {
 *            IDServicio_p : 200
 *            NombreServicios_p : Arreglo de llantas
 *            IDEspecialidad_p : 10
 *            Precio_p : 3500
 *       }
 * 
 * @apiSuccessExample {json}
 * 
 * {
     {
    "estado": true,
    "data": "Se guardaron correctamente los datos"
}
}
 * 
 */ 

app.post("/AgregarServicio",(req,res) => {
    AgregarServicio(req,res);
});

/**
 * @api {POST} /EliminarServicio Elimina un servicio por su id
 * @apiName EliminarServicio
 * @apiGroup Servicios
 * @apiDescripion Elimina un servicio por su id
 * @apiParam {Number} IDServicios_p parametro para eliminar
 * @apiSuccess {Boolean} estado indica el estado de la operacion
 * @apiSuccess {Object} data json con el id para eliminar
 * @apiError {Boolean} estado indica el estado de la operacion
 * @apiError {String} mensaje texto que contiene  el error 
 * 
 * 
 * @apiParamExample
 *       {
 *            IDServicio_p : 200
 *            
 *       }
 * 
 * @apiSuccessExample {json}
 * 
 * {
     {
    "estado": true,
    "data": "Se eliminaron los datos correctamente"
}
}
 * 
 */ 

app.post("/EliminarServicio",(req,res) => {
    EliminarServicio(req,res);
}); 

/**
 * @api {POST} /listarVehiculos muestra todos los vehiculos registrados
 * @apiName listarVehiculos
 * @apiGroup Vehiculos
 * @apiDescripion Lista todos los vehiculos registrados
 * 
 * 
 * @apiSuccess {Boolean} estado indica el estado de la operacion
 * @apiError {Boolean} estado indica el estado de la operacion
 * @apiError {String} mensaje texto que contiene  el error 
 * 
 * 
 * @apiSuccessExample {json}
 * 
 * {
    "estado": true,
    "data": [
        {
            "VEHICLE_PLATE": 1,
            "VEHICLE_MODEL": "Toyota Corolla",
            "COLOR": "Azul",
            "WHEELS": 4,
            "FUEL": "Gasolina",
            "CYLINDER": "4 cilindros",
            "ID_CLIENTES": 14
        },
        {
            "VEHICLE_PLATE": 2,
            "VEHICLE_MODEL": "Ford Mustang",
            "COLOR": "Negro",
            "WHEELS": 4,
            "FUEL": "Gasolina",
            "CYLINDER": "8 cilindros",
            "ID_CLIENTES": 6
        },
        {
            "VEHICLE_PLATE": 3,
            "VEHICLE_MODEL": "Honda Civic",
            "COLOR": "Blanco",
            "WHEELS": 4,
            "FUEL": "Gasolina",
            "CYLINDER": "4 cilindros",
            "ID_CLIENTES": 3
        },
        {
            "VEHICLE_PLATE": 4,
            "VEHICLE_MODEL": "Volkswagen Beetle",
            "COLOR": "Rojo",
            "WHEELS": 4,
            "FUEL": "Gasolina",
            "CYLINDER": "4 cilindros",
            "ID_CLIENTES": 20
        },
        {
            "VEHICLE_PLATE": 5,
            "VEHICLE_MODEL": "Tesla Model S",
            "COLOR": "Verde",
            "WHEELS": 4,
            "FUEL": "Eléctrico",
            "CYLINDER": "Motor eléctrico",
            "ID_CLIENTES": 18
        },
}
 * 
 */ 

app.post("/listarVehiculos",(req,res) => {
    listarTodosLosVehiculos(req,res);
});

/**
 * @api {POST} /AgregarVehiculo busca servicios por el id
 * @apiName AgregarVehiculo
 * @apiGroup Vehiculos
 * @apiDescripion Busca el listado de vehiculos para mostrar con su numero de placa
 * @apiParam {Number} Placa_p Parametro para buscar vehiculo
 * @apiSuccess {Boolean} estado indica el estado de la operacion
 * @apiSuccess {Object} data json con todos los vehiculos buscados
 * @apiError {Boolean} estado indica el estado de la operacion
 * @apiError {String} mensaje texto que contiene  el error 
 * 
 * 
 * @apiParamExample
 *       {
 *            Placa_p : 18
 *       }
 * 
 * @apiSuccessExample {json}
 * 
 * {
     "estado": true,
    "data": [
        {
           "VEHICLE_PLATE": 18,
            "VEHICLE_MODEL": "Toyota Corolla",
            "COLOR": "Azul",
            "WHEELS": 4,
            "FUEL": "Gasolina",
            "CYLINDER": "4 cilindros",
            "ID_CLIENTES": 14
        },
}
 * 
 */ 
app.post("/BuscarVehiculo",(req,res) => {
    BuscarVehiculo(req,res);
});

/**
 * @api {POST} /AgregarVehiculo agrega un vehiculo nuevo
 * @apiName AgregarVehiculo
 * @apiGroup Servicios
 * @apiDescripion Agrega el servicio con los datos requeridos
 * @apiParam {Number,String,String,Number,String,String,Number} Placa_p,Modelo_p,Color_p,Ruedas_p,Combustible_p,Cylindraje_p,cedulaCliente_p Parametro para agregar vehiculo
 * @apiSuccess {Boolean} estado indica el estado de la operacion
 * @apiSuccess {Object} data json con todos los datos para agregar un vehiculo
 * @apiError {Boolean} estado indica el estado de la operacion
 * @apiError {String} mensaje texto que contiene  el error 
 * 
 * 
 * @apiParamExample
 *       {
 *            Placa_p : 200
 *            Modelo_p : Kia
 *            Color_p : Negro
 *            Ruedas_p : 4
 *            Combustible_p : diesel
 *            Cylindraje_p : 4 cilindros
 *            cedulaCliente_p : 7
 *       }
 * 
 * @apiSuccessExample {json}
 * 
 * {
     {
    "estado": true,
    "data": "Se guardaron correctamente los datos"
}
}
 * 
 */ 

app.post("/AgregarVehiculo",(req,res) => {
    AgregarVehiculo(req,res);
});

/**
 * @api {POST} /EliminarVehiculo Elimina un vehiculo por su numero de placa
 * @apiName EliminarVehiculo
 * @apiGroup Vehiculos
 * @apiDescripion Elimina un vehiculo por su numero de placa
 * @apiParam {Number} Placa_p parametro para eliminar
 * @apiSuccess {Boolean} estado indica el estado de la operacion
 * @apiSuccess {Object} data json con el numero de placa para eliminar
 * @apiError {Boolean} estado indica el estado de la operacion
 * @apiError {String} mensaje texto que contiene  el error 
 * 
 * 
 * @apiParamExample
 *       {
 *            Placa_p : 200
 *            
 *       }
 * 
 * @apiSuccessExample {json}
 * 
 * {
     {
    "estado": true,
    "data": "Se eliminaron los datos correctamente"
}
}
 * 
 */ 

app.post("/EliminarVehiculo",(req,res) => {
    EliminarVehiculoo(req,res);
}); 

/**
 * @api {POST} /listarClientes muestra todos los clientes registrados
 * @apiName listarClientes
 * @apiGroup Clientes
 * @apiDescripion Lista todos los clientes registrados
 * 
 * 
 * @apiSuccess {Boolean} estado indica el estado de la operacion
 * @apiError {Boolean} estado indica el estado de la operacion
 * @apiError {String} mensaje texto que contiene  el error 
 * 
 * 
 * @apiSuccessExample {json}
 * 
 * {
    "estado": true,
    "data": [
        {
            
            "ID_CUSTOMER": 1,
            "NAME_CUSTOMER": "Jhon Pérez",
            "adress": "Calle 123, Ciudad",
            "telephone": "78787878"
        },
        {
            "ID_CUSTOMER": 2,
            "NAME_CUSTOMER": "Kevin Campos",
            "adress": "400 norte de Escuela El Eden",
            "telephone": "8890733"
        },
        {
            "ID_CUSTOMER": 3,
            "NAME_CUSTOMER": "Ana Rosa",
            "adress": "Upalaa",
            "telephone": "67676767"
        },
        {
            "ID_CUSTOMER": 4,
            "NAME_CUSTOMER": "Ana Lorena ",
            "adress": "Camino 456, Poblado",
            "telephone": "789123456"
        },

         ]
}
 * 
 */ 

app.post("/listarClientes",(req,res) => {
    listarTodosLosClientes(req,res);
});

/**
 * @api {POST} /BuscarClientes busca clientes por su numero de cedula
 * @apiName BuscarClientes
 * @apiGroup Clientes
 * @apiDescripion Busca el listado de clientes para mostrar con su numero de cedula
 * @apiParam {Number} IDCliente_p Parametro para buscar clientes
 * @apiSuccess {Boolean} estado indica el estado de la operacion
 * @apiSuccess {Object} data json con todos los clientes buscados
 * @apiError {Boolean} estado indica el estado de la operacion
 * @apiError {String} mensaje texto que contiene  el error 
 * 
 * 
 * @apiParamExample
 *       {
 *            IDCliente_p : 18
 *       }
 * 
 * @apiSuccessExample {json}
 * 
 * {
     "estado": true,
    "data": [
        {
           
            "ID_CUSTOMER": 18,
            "NAME_CUSTOMER": "Kevin Campos",
            "adress": "400 norte de Escuela El Eden",
            "telephone": "8890733"
        },
}
 * 
 */ 

app.post("/BuscarClientes",(req,res) => {
    BuscarCustomer(req,res);
});

/**
 * @api {POST} /AgregarClientes agrega un cliente nuevo
 * @apiName AgregarClientes
 * @apiGroup Clientes
 * @apiDescripion Agrega el cliente con los datos requeridos
 * @apiParam {Number,String,String,Number} CedulaCliente_p,NombreCliente_p,Direccion_p,Telefono_p Parametro para agregar un nuevo cliente
 * @apiSuccess {Boolean} estado indica el estado de la operacion
 * @apiSuccess {Object} data json con todos los datos para agregar un vehiculo
 * @apiError {Boolean} estado indica el estado de la operacion
 * @apiError {String} mensaje texto que contiene  el error 
 * 
 * 
 * @apiParamExample
 *       {
 *            CedulaCliente_p : 200
 *            NombreCliente_p : Pablo
 *            Direccion_p : Upala
 *            Telefono_p : 65878787
 *       }
 * 
 * @apiSuccessExample {json}
 * 
 * {
     {
    "estado": true,
    "data": "Se guardaron correctamente los datos"
}
}
 * 
 */ 

app.post("/AgregarClientes",(req,res) => {
    AgregarClientes(req,res);
});

/**
 * @api {POST} /EliminarClientes Elimina un cliente por su numero de cedula
 * @apiName EliminarClientes
 * @apiGroup Clientes
 * @apiDescripion Elimina un cliente por su numero de cedula
 * @apiParam {Number} CedulaCliente_p parametro para eliminar
 * @apiSuccess {Boolean} estado indica el estado de la operacion
 * @apiSuccess {Object} data json con el numero de placa para eliminar
 * @apiError {Boolean} estado indica el estado de la operacion
 * @apiError {String} mensaje texto que contiene  el error 
 * 
 * 
 * @apiParamExample
 *       {
 *            CedulaCliente_p : 200
 *            
 *       }
 * 
 * @apiSuccessExample {json}
 * 
 * {
     {
    "estado": true,
    "data": "Se eliminaron los datos correctamente"
}
}
 * 
 */ 

app.post("/EliminarClientes",(req,res) => {
    EliminarCliente(req,res);
}); 

/**
 * @api {POST} /ActualizarServicio actualiza un servicio respecto a su id
 * @apiName ActualizarServicio
 * @apiGroup Servicios
 * @apiDescripion actualiza el servicio con los datos requeridos
 * @apiParam {Number,String,String,Number} IDServicios_n,NombreServicios_n,IDEspecialidad_n,Precio_n Parametro para actualizar un Servicio
 * @apiSuccess {Boolean} estado indica el estado de la operacion
 * @apiSuccess {Object} data json con todos los datos para agregar un vehiculo
 * @apiError {Boolean} estado indica el estado de la operacion
 * @apiError {String} mensaje texto que contiene  el error 
 * 
 * 
 * @apiParamExample
 *       {
 *            IDServicios_n : 200
 *            NombreServicios_n : Arreglo de llantas
 *            IDEspecialidad_n : 1
 *            Precio_n : 4500
 *       }
 * 
 * @apiSuccessExample {json}
 * 
 * {
     {
    "estado": true,
    "data": "Se actualizaron los datos correctamente"
}
}
 * 
 */ 


app.post("/ActualizarServicio",(req,res) => {
    ActualizarServicios(req,res);
}); 

/**
 * @api {POST} /ActualizarVehiculo actualiza un vehiculo respecto a su numero de placa
 * @apiName ActualizarVehiculo
 * @apiGroup Vehiculo
 * @apiDescripion actualiza el servicio con los datos requeridos
 * @apiParam {Number,String,String,Number,String,String,Number} Placa_n,Modelo_n,Color_n,Ruedas_n,Combustible_n,Cylindraje_n,cedulaCliente_n Parametro para actualizar un vehiculo
 * @apiSuccess {Boolean} estado indica el estado de la operacion
 * @apiSuccess {Object} data json con todos los datos para agregar un vehiculo
 * @apiError {Boolean} estado indica el estado de la operacion
 * @apiError {String} mensaje texto que contiene  el error 
 * 
 * 
 * @apiParamExample
 *       {
 *            Placa_n : 200
 *            Modelo_n : Kia
 *            Color_n : Cafe
 *            Ruedas_n : 6
 *            Combustible_n : Gasolina
 *            Cylindraje_n : 4 cilindros
 *            cedulaCliente_n : 4
 *       }
 * 
 * @apiSuccessExample {json}
 * 
 * {
     {
    "estado": true,
    "data": "Se actualizaron los datos correctamente"
}
}
 * 
 */ 

app.post("/ActualizarVehiculo",(req,res) => {
    ActualizarVehiculos(req,res);
}); 
 /**
 * @api {POST} /ActualizarClientes actualiza un vehiculo respecto a su numero de placa
 * @apiName ActualizarClientes
 * @apiGroup Clientes
 * @apiDescripion actualiza el cliente con los datos requeridos
 * @apiParam {Number,String,String,Number} CedulaCliente_n,NombreCliente_n,Direccion_n,Telefono_n Parametro para actualizar un cliente
 * @apiSuccess {Boolean} estado indica el estado de la operacion
 * @apiSuccess {Object} data json con todos los datos para agregar un vehiculo
 * @apiError {Boolean} estado indica el estado de la operacion
 * @apiError {String} mensaje texto que contiene  el error 
 * 
 * 
 * @apiParamExample
 *       {
 *            CedulaCliente_n : 200
 *            NombreCliente_n : Kia
 *            Direccion_n : Cafe
 *            Telefono_n : 6
 *       }
 * 
 * @apiSuccessExample {json}
 * 
 * {
     {
    "estado": true,
    "data": "Se actualizaron los datos correctamente"
}
}
 * 
 */ 

app.post("/ListarFacturas",(req,res) => {
    listarTodasLasFacturas(req,res);
}); 

/**
 * @api {POST} /ListarFacturas muestra todos las facturas registradas
 * @apiName ListarFacturas
 * @apiGroup Facturas
 * @apiDescripion Lista todos las facturas registradas
 * 
 * 
 * @apiSuccess {Boolean} estado indica el estado de la operacion
 * @apiError {Boolean} estado indica el estado de la operacion
 * @apiError {String} mensaje texto que contiene  el error 
 * 
 * 
 * @apiSuccessExample {json}
 * 
 * {
    "estado": true,
    "data": [
       {
                "IDFactura": 860,
                "Fecha_Factura": null,
                "ID_CUSTOMER": 133,
                "NAME_CUSTOMER": "Pablo",
                "adress": "upala",
                "telephone": "50664047957",
                "IDservicio": 1,
                "Nombre_Servicio": "Servicio de diagnóstico de problemas en transmisiones manuales y automáticas.",
                "Cantidad_Servicio": 1,
                "Precio": 2000,
                "Monto": "2000.00",
                "Descuento": "200.00",
                "Total_IVA": "234.00",
                "Total": "2034.00"
            },
            {
                "IDFactura": 861,
                "Fecha_Factura": null,
                "ID_CUSTOMER": 133,
                "NAME_CUSTOMER": "Pablo",
                "adress": "upala",
                "telephone": "50664047957",
                "IDservicio": 1,
                "Nombre_Servicio": "Servicio de diagnóstico de problemas en transmisiones manuales y automáticas.",
                "Cantidad_Servicio": 1,
                "Precio": 2000,
                "Monto": "2000.00",
                "Descuento": "200.00",
                "Total_IVA": "234.00",
                "Total": "2034.00"
            },
         ]
}
 * 
 */ 

app.post("/ListarFacturas",(req,res) => {
    listarTodasLasFacturas(req,res);
}); 

/**
 * @api {POST} /AgregarFacturas agrega un cliente nuevo
 * @apiName AgregarFacturas
 * @apiGroup Facturas
 * @apiDescripion Agrega la factura con los datos requeridos
 * @apiParam {Number,datetime,Number,Number,Number,decimal} IDFactura_p, Fecha_p, IDCliente_p, IDServicio_p, Cantidad_p, Descuento_p Parametro para agregar una nueva factura
 * @apiSuccess {Boolean} estado indica el estado de la operacion
 * @apiSuccess {Object} data json con todos los datos para agregar un vehiculo
 * @apiError {Boolean} estado indica el estado de la operacion
 * @apiError {String} mensaje texto que contiene  el error 
 * 
 * 
 * @apiParamExample
 *       {
 *            IDFactura_p : 200
 *            Fecha_p : 11/02/2024
 *            IDCliente_p : 1
 *            IDServicio_p : 3
 *            Cantidad_p : 1
 *            Descuento_p : 0.10
 *       }
 * 
 * @apiSuccessExample {json}
 * 
 * {
     {
    "estado": true,
    "data": "Se guardaron correctamente los datos"
}
}
 * 
 */ 

app.post("/AgregarFacturas",(req,res) => {
    AgregarFactura(req,res);
}); 

/**
 * @api {POST} /BuscarFacturas busca Facturas por su numero de factura
 * @apiName BuscarFacturas
 * @apiGroup Facturas
 * @apiDescripion Busca el listado de facturas para mostrar con su numero de factura
 * @apiParam {Number} IDFactura_p Parametro para buscar facturas
 * @apiSuccess {Boolean} estado indica el estado de la operacion
 * @apiSuccess {Object} data json con todos las facturas buscadas
 * @apiError {Boolean} estado indica el estado de la operacion
 * @apiError {String} mensaje texto que contiene  el error 
 * 
 * 
 * @apiParamExample
 *       {
 *            IDFactura_p : 18
 *       }
 * 
 * @apiSuccessExample {json}
 * 
 * {
     "estado": true,
    "data": [
        {
           
               "IDFactura": 18,
                "Fecha_Factura": null,
                "ID_CUSTOMER": 133,
                "NAME_CUSTOMER": "Pablo",
                "adress": "upala",
                "telephone": "50664047957",
                "IDservicio": 1,
                "Nombre_Servicio": "Servicio de diagnóstico de problemas en transmisiones manuales y automáticas.",
                "Cantidad_Servicio": 1,
                "Precio": 2000,
                "Monto": "2000.00",
                "Descuento": "200.00",
                "Total_IVA": "234.00",
                "Total": "2034.00"
        },
}
 * 
 */ 

app.post("/BuscarFacturas",(req,res) => {
    BuscarFactura(req,res);
});

app.post("/ActualizarClientes",(req,res) => {
    ActualizarCliente(req,res);
});


//Creamos el servidor
const server = http.createServer(app);
//le indicamos que estara escuchando en el puerto que definimos anteriormente
server.listen(PORT, () => {//Callback que se ejecuta cuando el puerto esta listo
    console.log(`Servidor esta escuchando en el puerto ${PORT}`);
})