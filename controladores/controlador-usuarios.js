

//importar express validator
const { check, validationResult } = require('express-validator')


//importamos el modelo
const { ModeloRegistrarUsuario } = require('../models/modelo-usuarios');


//importar helper de cifrar contraseña
const { cifrarPassword } = require('../helpers/cifrar-password');
//importar hellper Token
const { generarTokenString } = require('../helpers/token-usuario');
//importamos hellper email
const { EmailConfirmacionRegistro }  = require('../helpers/enviar-email');




//REGISTRO DE USUARIOS
const registrarUsuario = async (req, resp) => {

    //console.log(req.body)
    //validacion de formulario
    await check('nombre').notEmpty().withMessage('El campo nombre esta vacio').run(req);
    await check('email').notEmpty().withMessage('El campo email esta vacio').run(req);
    await check('password').notEmpty().withMessage('El password esta vacio').run(req);
    await check('repetirPass').equals(req.body.password).withMessage('los Password no son iguales').run(req)

    const validarCampos = validationResult(req);

    if( !validarCampos.isEmpty() ){ //si no esta vacio hay errores

        return resp.status(400).json({
            mensaje: "Alguno de los campos esta vacio",
            errores : validarCampos.array()
        })
    }



    //verificar que no exista en la DB
    const usuario = await ModeloRegistrarUsuario.findOne({ where: { email: req.body.email }  })
    if( usuario ){

        return resp.status(400).json({
            mensaje: "El usuario ya existe"
        })
    }




    //cifrar contraseña
    const cifrarPass = await cifrarPassword ( req.body.password );



    //generar token
    const TokenCifrado = generarTokenString()
  


    //guardar usuario
    const usuarioNuevo = await ModeloRegistrarUsuario.create({
        nombre:      req.body.nombre,
        email:       req.body.email,
        password:    cifrarPass,
        token:       TokenCifrado,
        confirmado: null
    })

    

    //Enviar correo para confirmacion
    EmailConfirmacionRegistro( usuarioNuevo )
    

    return resp.status(200).json({
        mensaje:"se ha enviado el correo correctamente"
    })
}


const confirmarRegistroDeCuenta = async(req, resp) => {

    const tokenCorreo = req.params.token;
   

    //verificamos que el token sea el mismo del registro
    const usuario = await ModeloRegistrarUsuario.findOne({ where: { token :  tokenCorreo} })
    
    if( !usuario ){
        return resp.status(400).json({
            mensaje:"el token y usuario no existe en la base de datos o  tu cuenta ya ha sido confirmada"
        })
    }


    //si existe
    usuario.token = null;
    usuario.confirmado = true;

    usuario.save();


    //direccionar a pantalla mensaje
    resp.redirect('http://localhost:4200/registroConfirmado');

    return resp.status(201).json({
        status:'Sucess',
        mensaje:"Se ha confirmado correctamente"

    })
}





//LOGIN DE USUARIOS
const loginUsuarios = async(req, resp) =>{

    console.log("Ingresamos al controlador de usuarios");
}







module.exports = {

    registrarUsuario,
    confirmarRegistroDeCuenta,
    loginUsuarios
}
