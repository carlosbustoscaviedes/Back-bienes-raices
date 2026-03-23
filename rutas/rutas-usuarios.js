

//importamos express
const express = require('express');
//usarRuta
const usarRouter  = express.Router();


//importar controlador
const controladorUsuarios = require('../controladores/controlador-usuarios');






//registro usuarios
usarRouter.post('/registrarUsuario',      controladorUsuarios.registrarUsuario )
usarRouter.get('/comprobarCuenta/:token', controladorUsuarios.confirmarRegistroDeCuenta);



//LOGIN USUARIOS
usarRouter.post('/loginUsuario', controladorUsuarios.loginUsuarios );







module.exports = usarRouter
