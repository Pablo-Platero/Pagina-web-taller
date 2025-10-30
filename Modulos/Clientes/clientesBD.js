//importacion de los modulos
const { error } = require("console");
const conectarDB = require("../conexion/conexion.js");
const conexion = conectarDB;


function listarTodosLosClientes(req,res){
    conexion.query(
        "select * from u481278819_taller.CUSTOMER",
        (error, results) => {
            if(error){

                //arrojamos un estado 500 (error interno del servidor)
                return res.status(500).json({estado:false,mensaje:error});

            }
            else{
                //en caso de todo estar ok,arrojamos un estado 200 (exitoso)
                return res.status(200).json({estado: true,data:results});
            }
        }
    )
}

function BuscarCliente(req,res){
    const {IDCliente_p} = req.body;
    console.log(req.body);

    if(!IDCliente_p){
        return res.status(400).json({estado:false,mensaje:"debes proporcionar IDCategory_p:Number y no debe ser vacio"});
    }
    const consultaSQL = "Select * from u481278819_taller.CUSTOMER where  IDCUSTOMER=?";

    conexion.query(consultaSQL,[IDCliente_p],(err,results) => {

     if(err){
        res.status(500).json({
            estado: false,
            mensaje:"Ocurrio un error: "+err
        });
     }else{
        if(results.length > 0){
            res.status(200).json({estado:true,data:results});

        }else{
            res.status(200).json({estado: true,data:"No existen clientes con esa cedula"})
        }
     }
    });

}


function AgregarClientes(req,res){
    const {CedulaCliente_p,NombreCliente_p,Direccion_p,Telefono_p} = req.body;
    console.log(req.body);

    if(!CedulaCliente_p && !NombreCliente_p && !Direccion_p && !Telefono_p){
        return res.status(400).json({estado:false,data:"No puedes dejar campos vacios"});
    }
    const ExisteCliente = "Select * from u481278819_taller.CUSTOMER where  ID_CUSTOMER=?";

    conexion.query(ExisteCliente,[CedulaCliente_p],(err,results) => {

        if(err){
            return  res.status(500).json({
                 estado: false,
                 data:"Ocurrio un error: "+err
             });
          }else{
             if(results.length > 0){
                return res.status(200).json({estado: false,data:"Ya existen clientes con ese numero de cedula"})
             }
          }
         });

    const consultaSQL = 'CALL  SP_INSERTAR_CUSTOMER (?,?,?,?);';

    conexion.query(consultaSQL,[CedulaCliente_p, NombreCliente_p, Direccion_p, Telefono_p],(err,results) => {

     if(err){
        res.status(500).json({
            estado: false,
            data:"Ocurrio un error: "+err
        });
     }else{
        res.status(200).json({estado: true,data:"Se guardaron correctamente los datos"});
     }
    });

}


function EliminarCliente(req,res){
    const {CedulaCliente_p} = req.body;
    console.log(req.body);

    if(!CedulaCliente_p){
        return res.status(400).json({estado:false,mensaje:"debes proporcionar IDCategory_p:Number y no debe ser vacio"});
    }

    
    const consultaSQL = 'CALL SP_ELIMINAR_CUSTOMER (?);';

    conexion.query(consultaSQL,[CedulaCliente_p],(err,results) => {

        if (err) {
            return res.status(500).json({
                estado: false,
                data: "Ocurrió un error: " + err
            });
        }

        
        if (results.affectedRows === 0) {
            
            return res.status(404).json({
                estado: false,
                data: "El Cliente con la cedula proporcionada no existe."
            });
        }else{
            res.status(200).json({
                estado: true,
                data: "El cliente ha sido eliminado con éxito."
            });
        }
    });

}



function ActualizarCliente(req,res){
    const {CedulaCliente_n,NombreCliente_n,Direccion_n,Telefono_n} = req.body;
    console.log(req.body);

    if(!CedulaCliente_n && !NombreCliente_n && !Direccion_n && !Telefono_n){
        return res.status(400).json({estado:false,mensaje:"debes proporcionar CedulaCliente:Number y no debe ser vacio"});
    }
    const consultaSQL = 'CALL  SP_ACTUALIZAR_CUSTOMER (?,?,?,?);';

    conexion.query(consultaSQL,[CedulaCliente_n, NombreCliente_n, Direccion_n, Telefono_n],(err,results) => {

        if (err) {
            return res.status(500).json({
                estado: false,
                data: "Ocurrió un error: " + err
            });
        }

        
        if (results.affectedRows === 0) {
            
            return res.status(404).json({
                estado: false,
                data: "El Cliente con la cedula proporcionada no existe."
            });
        }else{
            res.status(200).json({
                estado: true,
                data: "Actualizacion exitosa"
            });
        }
    });

}

function BuscarCustomer(req,res){
    const {IDCliente_p} = req.body;
    console.log(req.body);

    if(!IDCliente_p){
        return res.status(400).json({estado:false,mensaje:"debes proporcionar IDCliente_p:Number y no debe ser vacio"});
    }
    const consultaSQL = "Select * from u481278819_taller.CUSTOMER where  ID_CUSTOMER=?";

    conexion.query(consultaSQL,[IDCliente_p],(err,results) => {

     if(err){
        res.status(500).json({
            estado: false,
            mensaje:"Ocurrio un error: "+err
        });
     }else{
        if(results.length > 0){
            res.status(200).json({estado:true,data:results});

        }else{
            res.status(200).json({estado: true,data:"No existen clientes con esa cedula"})
        }
     }
    });

}


//exportamos la funcion que desarrollamos
module.exports = {listarTodosLosClientes,BuscarCliente,AgregarClientes,BuscarCustomer,EliminarCliente,ActualizarCliente};