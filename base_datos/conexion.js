
//importamos variables de entorno
const dotenv = require('dotenv');
dotenv.config()


//importamos secuelize
const { Sequelize } = require('sequelize');


//definir conexion
const definirConexion = new Sequelize(process.env.BASE_DATOS, process.env.USUARIO, process.env.PASS, {

    host:process.env.HOST,
    port:process.env.PUERTO, //puerto sql
    dialect:process.env.NOMBRE_DB,
    define:{//fecha de creacion y actualizacion de los datos
        timestamps:true
    },
    pool:{
        max:5, //maximo de conexiones
        min:0, //minimo de conexiones
        acquire: 30000, //terminar coexion en 30 segundos si no hay actividad
        idle: 1000 //cerrar conxion
    },
    operatorAliases: false // desactivar opreradores $or etc.

})




//conectar a MYSQL
async function conectarDB(){

    try{

        //autenticar la conexion
        await definirConexion.authenticate() //autenticar conexion
        await definirConexion.sync() // si no existes tablas crearlas
        
        console.log('se ha conectado correctamente a la base de datos');

    }catch(error){

        console.log("error al conectar la base de datos: " + error)
    }

}


module.exports = {

    definirConexion,
    conectarDB
}
