
//importamos conexion
const { conectarDB } = require('./base_datos/conexion');
conectarDB();


//importamos express
const express = require('express');
const usarExpress = express()


//habilitar Cors- cruzamiento navegadores
const cors = require('cors');
usarExpress.use( cors() );


//habilitar json
usarExpress.use( express.json() )


//habilitamos lectura de formularios
usarExpress.use( express.urlencoded( { extended:true }) );




//importamos rutas
const rutasUsuarios = require('./rutas/rutas-usuarios')
usarExpress.use(rutasUsuarios)





//crear el servidor
usarExpress.listen( 5000, () => {
    
    console.log("servidor corriendo");

})
