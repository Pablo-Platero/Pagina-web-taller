const { error } = require("console");
const conectarDB = require("../conexion/conexion.js");
const conexion = conectarDB;


function ConfirmarUsuario(req, res) {
    
    const { usuario_p, contrasennia_p } = req.body;
    console.log(req.body);

    // Verifica que usuario_p y contrasennia_p no sean vacíos
    if (!usuario_p || !contrasennia_p) {
        return res.status(400).json({
            estado: false,
            mensaje: "Debes proporcionar usuario_p y contrasennia_p, y no deben ser vacíos."
        });
    }

    const consultaSQL = "SELECT FN_EXISTE_USUARIO(?, ?)";

    conexion.query(consultaSQL, [usuario_p, contrasennia_p], (err, results) => {
        if (err) {
            return res.status(500).json({
                estado: false,
                mensaje: "Ocurrió un error: " + err
            });
        }
          console.log(results);
        
        if (results.length > 0 && results[0][0] === 1) {
            res.status(200).json({
                estado: true,
                data: "Usuario existe"
            });
        } else {
            res.status(200).json({
                estado: true,
                data: "No existe este usuario"
            });
        }
    });
}


function IniciarSesion(req,res){
    const {Usuario_n,Contrasennia_n}=req.body;

    console.log(req.body);

    if (!Usuario_n && !Contrasennia_n){
        return res.status(400).json({
            estado: false,
            mensaje: "Debes proporcionar tu usuario y contraseña"
        })
    }

    const consultaSQL = "Select * from Usuario where Nombre= ? and Contrasennia=? ";

    conexion.query(consultaSQL,[Usuario_n,Contrasennia_n],(err,results)=> {
        if(err){
            return res.status(500).json({
                estado:false,
                mensaje:"Ocurrio un error: "+ err.message
            });
        }

        if(results.length > 0){
            res.status(200).json({  
                estado:true,
                mensaje:"Inicio de sesion exitoso",
                data:results
            });
            
        }
        else{
            res.status(401).json({
                estado:false,
                mensaje:"Usuario o contraseña incorrecto"
            })
        }
    })


}

// Exportamos la función que desarrollamos
module.exports = { ConfirmarUsuario,IniciarSesion };