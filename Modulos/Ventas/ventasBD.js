//importacion de los modulos
const { error } = require("console");
const conectarDB = require("../conexion/conexion.js");
const conexion = conectarDB;

function listarTodasLasFacturas(req,res){
    conexion.query(
        "call SP_LISTAR_FACTURAS_DETALLES",
        (error, results) => {
            if(error){

                
                return res.status(500).json({estado:false,mensaje:error});

            }
            else{
                
                return res.status(200).json({estado: true,data:results});
            }
        }
    )
}



function AgregarFactura(req, res) {
    const { IDFactura_p, Fecha_p, IDCliente_p, IDServicio_p, Cantidad_p, Descuento_p } = req.body;
    console.log("Datos recibidos:", req.body);

    
    if (!IDFactura_p || !IDCliente_p || !IDServicio_p || !Cantidad_p || !Descuento_p) {
        console.error("Campos vacíos detectados");
        return res.status(400).json({ estado: false, data: "No puedes dejar campos vacíos" });
    }

    
    const existeFacturaSQL = "CALL SP_BUSCAR_FACTURA_SERVICIO (?)";
    conexion.query(existeFacturaSQL, [IDFactura_p], (err, results) => {
        if (err) {
            console.error("Error al verificar existencia de la factura:", err);
            return res.status(500).json({ estado: false, data: "Ocurrió un error al verificar la existencia de la factura: " + err.message });
        }

        if (results[0].length > 0) {
            console.log("Factura ya existe");
            return res.status(400).json({ estado: false, data: "Ya existe ese número de factura" });
        }

        
        const consultaSQL = 'CALL SP_AGREGAR_FACTURA_SERVICIO (?, ?, ?, ?, ?, ?)';
        conexion.query(consultaSQL, [IDFactura_p, Fecha_p, IDCliente_p, IDServicio_p, Cantidad_p, Descuento_p], (err, results) => {
            if (err) {
                console.error("Error al agregar la factura:", err);
                return res.status(500).json({ estado: false, data: "Ocurrió un error al agregar la factura: " + err.message });
            }

            
            const telefonoClienteSQL = 'SELECT telephone FROM CUSTOMER WHERE ID_CUSTOMER = ?';
            conexion.query(telefonoClienteSQL, [IDCliente_p], (err, telefonoResults) => {
                if (err) {
                    console.error("Error al obtener el teléfono del cliente:", err);
                    return res.status(500).json({ estado: false, data: "Ocurrió un error al obtener el teléfono del cliente: " + err.message });
                }

                if (telefonoResults.length === 0) {
                    console.error("Número de teléfono del cliente no encontrado");
                    return res.status(404).json({ estado: false, data: "Número de teléfono del cliente no encontrado." });
                }

                const telefonoCliente = telefonoResults[0]?.telephone || null;
                console.log("Número de teléfono del cliente:", telefonoCliente);

                
                res.status(200).json({ estado: true, data: "Se guardaron correctamente los datos", telefono: telefonoCliente });
            });
        });
    });
}


function BuscarFactura(req,res){
    const {IDFactura_p} = req.body;
    console.log(req.body);

    if(!IDFactura_p){
        return res.status(400).json({estado:false,mensaje:"debes proporcionar IDFactura_p:Number y no debe ser vacio"});
    }
    const consultaSQL = "call SP_BUSCAR_FACTURA_SERVICIO (?)";

    conexion.query(consultaSQL,[IDFactura_p],(err,results) => {

     if(err){
        res.status(500).json({
            estado: false,
            mensaje:"Ocurrio un error: "+err
        });
     }else{
        if(results.length > 0){
            res.status(200).json({estado:true,data:results});

        }else{
            res.status(200).json({estado: true,data:"No existen Facturas con ese id"})
        }
     }
    });

}

module.exports ={listarTodasLasFacturas,AgregarFactura,BuscarFactura};