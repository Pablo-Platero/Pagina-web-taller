//importacion del modulo de mysql
const mysql = require("mysql2");




// Crea una conexión a la base de datos
const conexion = mysql.createPool({
    host: "jyjtechsolutions.com",
    user: "u481278819_usrtaller",
    database: "u481278819_taller",
    password: "Taller24*12",
    port: 3306
});

// Conecta a la base de datos
// conexion.connect((err) => {
//     if (err) {
//         console.error('Error al conectar a la base de datos: ', err);
//         return;
//     }
//     console.log('Conectado a la base de datos.');
// });

module.exports = conexion;



//con esta instruccion ponemos a disposicion las funciones ante los demas modulos (archivos)
//que importen a conexion.j

