
//importar sequelize
const { DataTypes } = require('sequelize');


//importamos configuracion de DB
const { definirConexion } = require('../base_datos/conexion') 


//crear modelo sequelize
const ModeloRegistrarUsuario = definirConexion.define('registro-usuarios', {

    nombre:{
        type:DataTypes.STRING,
        allownull:false
    },
    email:{
        type:DataTypes.STRING,
        allownull:false
    },
    password:{
        type:DataTypes.STRING,
        allownull:false
    },
    token: DataTypes.STRING,
    confirmado: DataTypes.BOOLEAN

})



module.exports = {

    ModeloRegistrarUsuario
}
