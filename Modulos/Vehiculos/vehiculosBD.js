//importacion de los modulos
const { error } = require("console");
const conectarDB = require("../conexion/conexion.js");
const conexion = conectarDB;



function listarTodosLosVehiculos(req,res){
    conexion.query(
        "select * from u481278819_taller.vehicle",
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


function BuscarVehiculo(req,res){
    const {Placa_p} = req.body;
    console.log(req.body);

    if(!Placa_p){
        return res.status(400).json({estado:false,mensaje:"debes proporcionar Placa_p:Number y no debe ser vacio"});
    }
    const consultaSQL = "Select * from u481278819_taller.vehicle where  VEHICLE_PLATE=?";

    conexion.query(consultaSQL,[Placa_p],(err,results) => {

     if(err){
        res.status(500).json({
            estado: false,
            mensaje:"Ocurrio un error: "+err
        });
     }else{
        if(results.length > 0){
            res.status(200).json({estado:true,data:results});

        }else{
            res.status(200).json({estado: true,data:"No existen vehiculos con esa placa"})
        }
     }
    });

}


function AgregarVehiculo(req,res){
    const {Placa_p,Modelo_p,Color_p,Ruedas_p,Combustible_p,Cylindraje_p,cedulaCliente_p} = req.body;
    console.log(req.body);

    if(!Placa_p && !Modelo_p && !Color_p && !Ruedas_p && !Combustible_p && !Cylindraje_p && !cedulaCliente_p){
        return res.status(400).json({estado:false,data:"debes proporcionar IDCategory_p:Number y no debe ser vacio"});
    }

    const ExisteVehiculo = "Select * from u481278819_taller.vehicle where  VEHICLE_PLATE=?";

    conexion.query(ExisteVehiculo,[Placa_p],(err,results) => {

        if(err){
            return  res.status(500).json({
                 estado: false,
                 data:"Ocurrio un error: "+err
             });
          }else{
             if(results.length > 0){
                return res.status(200).json({estado: false,data:"Ya existe ese numero de placa"})
             }
          }
         });


    const consultaSQL = 'CALL  SP_INSERT_VEHICLE (?,?,?,?,?,?,?);';

    conexion.query(consultaSQL,[Placa_p, Modelo_p, Color_p, Ruedas_p,Combustible_p,Cylindraje_p,cedulaCliente_p],(err,results) => {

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




function EliminarVehiculoo(req, res) {
    const { Placa_p } = req.body;
    console.log(req.body);
    if (!Placa_p) {
        return res.status(400).json({
            estado: false,
            data: "Debes proporcionar una placa de vehículo y no debe estar vacía."
        });
    }
    const consultaSQL = 'CALL SP_ELIMINAR_VEHICLE(?);';

    conexion.query(consultaSQL, [Placa_p], (err, results) => {
        if (err) {
            return res.status(500).json({
                estado: false,
                data: "Ocurrió un error: " + err
            });
        }

        
        if (results.affectedRows === 0) {
            
            return res.status(404).json({
                estado: false,
                data: "El vehículo con la placa proporcionada no existe."
            });
        }else{
            res.status(200).json({
                estado: true,
                data: "El vehículo ha sido eliminado con éxito."
            });
        }

    });
}


function ActualizarVehiculos(req,res){
    const {Placa_n,Modelo_n,Color_n,Ruedas_n,Combustible_n,Cylindraje_n,cedulaCliente_n} = req.body;
    console.log(req.body);

    if(!Placa_n && !Modelo_n && !Color_n && !Ruedas_n && !Combustible_n && !Cylindraje_n && !cedulaCliente_n){
        return res.status(400).json({estado:false,mensaje:"No puedes dejar campos vacios"});
    }
    const consultaSQL = 'CALL  SP_ACTUALIZAR_VEHICLE (?,?,?,?,?,?,?);';

    conexion.query(consultaSQL,[Placa_n, Modelo_n, Color_n, Ruedas_n,Combustible_n,Cylindraje_n,cedulaCliente_n],(err,results) => {

        if (err) {
            return res.status(500).json({
                estado: false,
                data: "Ocurrió un error: " + err
            });
        }

        
        if (results.affectedRows === 0) {
            
            return res.status(404).json({
                estado: false,
                data: "El vehículo con la placa proporcionada no existe."
            });
        }else{
            res.status(200).json({
                estado: true,
                data: "Actualizacion exitosa"
            });
        }

    });

}




//exportamos la funcion que desarrollamos
module.exports = {listarTodosLosVehiculos,BuscarVehiculo,AgregarVehiculo,EliminarVehiculoo,ActualizarVehiculos};