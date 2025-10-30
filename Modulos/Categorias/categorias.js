//importacion de los modulos
const { error } = require("console");
const conectarDB = require("../conexion/conexion.js");
const conexion = conectarDB;

/**
 * funcion para retornar todas las listas de peliculas del taller
 * @param {*} req listado de parametros a recibir
 * @param {*} res Retorno de respuestas (de errores y exitosas)
 */
function listarTodasLasCategorias(req,res){
        conexion.query(
            "select * from u481278819_taller.category",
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


function consultarIdCategoria(req,res){
    const {IDCategory_p} = req.body;
    console.log(req.body);

    if(!IDCategory_p){
        return res.status(400).json({estado:false,mensaje:"debes proporcionar IDCategory_p:Number y no debe ser vacio"});
    }
    const consultaSQL = "Select * from u481278819_taller.category where IDCategory =?";

    conexion.query(consultaSQL,[IDCategory_p],(err,results) => {

     if(err){
        res.status(500).json({
            estado: false,
            mensaje:"Ocurrio un error: "+err
        });
     }else{
        if(results.length > 0){
            res.status(200).json({estado:true,data:results});

        }else{
            res.status(200).json({estado: true,data:"No existen categorias con ese id"})
        }
     }
    });

}




function AgregarCategoria(req,res){
    const {IDCategoria_p,NombreCategoria_p} = req.body;
    console.log(req.body);

    if(!IDCategoria_p && !NombreCategoria_p){
        return res.status(400).json({estado:false,mensaje:"debes proporcionar IDCategory_p:Number y no debe ser vacio"});
    }
    const consultaSQL = 'CALL SP_INSERTAR_CATEGORY (?,?);';

    conexion.query(consultaSQL,[IDCategoria_p, NombreCategoria_p],(err,results) => {

     if(err){
        res.status(500).json({
            estado: false,
            mensaje:"Ocurrio un error: "+err
        });
     }else{
        res.status(200).json({estado: true,data:"Se guardaron correctamente los datos"});
     }
    });

}

function EliminarCategoria(req,res){
    const {IDCategoria_p} = req.body;
    console.log(req.body);

    if(!IDCategoria_p){
        return res.status(400).json({estado:false,mensaje:"debes proporcionar IDCategory_p:Number y no debe ser vacio"});
    }
    const consultaSQL = 'CALL SP_ELIMINAR_CATEGORIA (?);';

    conexion.query(consultaSQL,[IDCategoria_p],(err,results) => {

     if(err){
        res.status(500).json({
            estado: false,
            mensaje:"Ocurrio un error: "+err
        });
     }else{
        res.status(200).json({estado: true,data:"Se eliminaron correctamente los datos"});
     }
    });

}




//exportamos la funcion que desarrollamos
module.exports = {listarTodasLasCategorias,consultarIdCategoria,AgregarCategoria,EliminarCategoria};