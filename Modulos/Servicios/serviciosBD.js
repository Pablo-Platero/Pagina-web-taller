//importacion de los modulos
const { error } = require("console");
const conectarDB = require("../conexion/conexion.js");
const conexion = conectarDB;

function listarTodosLosServicios(req,res){
    conexion.query(
        "select * from u481278819_taller.detalles_services",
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


function BuscarIdServicio(req,res){
    const {IDServicio_p} = req.body;
    console.log(req.body);

    if(!IDServicio_p){
        return res.status(400).json({estado:false,mensaje:"debes proporcionar IDServicio_p:Number y no debe ser vacio"});
    }
    const consultaSQL = "Select * from u481278819_taller.detalles_services where  IDservices=?";

    conexion.query(consultaSQL,[IDServicio_p],(err,results) => {

     if(err){
        res.status(500).json({
            estado: false,
            mensaje:"Ocurrio un error: "+err
        });
     }else{
        if(results.length > 0){
            res.status(200).json({estado:true,data:results});

        }else{
            res.status(200).json({estado: true,data:"No existen servicios con ese id"})
        }
     }
    });

}


function AgregarServicio(req,res){
    const {IDServicios_p,NombreServicios_p,IDEspecialidad_p,Precio_p} = req.body;
    console.log(req.body);

    if(!IDServicios_p && !NombreServicios_p && !IDEspecialidad_p && !Precio_p){
        return res.status(400).json({estado:false,data:"No puedes dejar cambios vacios"});
    }

    const ExisteServicio = "Select * from u481278819_taller.detalles_services where  IDservices=?";

    conexion.query(ExisteServicio,[IDServicios_p],(err,results) => {

        if(err){
          return  res.status(500).json({
               estado: false,
               data:"Ocurrio un error: "+err
           });
        }else{
           if(results.length > 0){
              return res.status(200).json({estado: false,data:"Ya existen servicios con ese id"})
           }
        }
       });
   
    const consultaSQL = 'CALL  SP_INSERTAR_DETALLE (?,?,?,?);';

    conexion.query(consultaSQL,[IDServicios_p, NombreServicios_p, IDEspecialidad_p, Precio_p],(err,results) => {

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

function EliminarServicio(req,res){
    const {IDServicio_p} = req.body;
    console.log(req.body);

    if(!IDServicio_p){
        return res.status(400).json({estado:false,mensaje:"debes proporcionar IDCategory_p:Number y no debe ser vacio"});
    }
    
    const consultaSQL = 'CALL SP_ELIMINAR_DETALLES (?);';

    conexion.query(consultaSQL,[IDServicio_p],(err,results) => {

        if (err) {
            return res.status(500).json({
                estado: false,
                data: "Ocurrió un error: " + err
            });
        }

        
        if (results.affectedRows === 0) {
            
            return res.status(404).json({
                estado: false,
                data: "El id del servicio proporcionado no existe."
            });
        }else{
            res.status(200).json({
                estado: true,
                data: "El id del servicio ha sido eliminado con éxito."
            });
        }
    });

}




function ActualizarServicios(req,res){
    const {IDServicios_n,NombreServicios_n,IDEspecialidad_n,Precio_n} = req.body;
    console.log(req.body);

    if(!IDServicios_n && !NombreServicios_n && !IDEspecialidad_n && !Precio_n){
        return res.status(400).json({estado:false,mensaje:" no puedes dejar campos vacios"});
    }

    
    const consultaSQL = 'CALL  SP_ACTUALIZAR_DETALLES_SERVICES (?,?,?,?);';

    conexion.query(consultaSQL,[IDServicios_n, NombreServicios_n, IDEspecialidad_n, Precio_n],(err,results) => {

        if (err) {
            return res.status(500).json({
                estado: false,
                data: "Ocurrió un error: " + err
            });
        }

        
        if (results.affectedRows === 0) {
            
            return res.status(404).json({
                estado: false,
                data: "El id del servicio proporcionado no existe"
            });
        }else{
            res.status(200).json({
                estado: true,
                data: "Actualizacion existosa"
            });
        }
    });

}




//exportamos la funcion que desarrollamos
module.exports = {listarTodosLosServicios,BuscarIdServicio,AgregarServicio,EliminarServicio,ActualizarServicios};
