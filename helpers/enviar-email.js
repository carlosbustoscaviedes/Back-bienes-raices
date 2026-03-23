


//importar node mailer
const nodemailer = require('nodemailer');

//importar variables de entorno
const dotenv = require('dotenv');
dotenv.config()



const EmailConfirmacionRegistro = async( usuarioNuevo ) => {

    //configurar correo que envia
    const miEmail = nodemailer.createTransport({

        host:process.env.HOST_GMAIL,
        port:process.env.PUERTOGMAIL,
        secure:false,

        auth:{
            user:process.env.MICORREO,
            pass:process.env.MIPASSWORD
        },

        tls:{
            rejectUnauthorized: false
        }

    })


    //enviar correo a destinatario
    miEmail.sendMail({

        from:"Bienes racices confirmar registro",// de quien
        to: usuarioNuevo.email, // a la persona
        subject: "Confiraciond de registro", // bandeja entrada

        //cuerpo correo
        text:`Hola bueno dias ${ usuarioNuevo.nombre } confirma el registrod en tu cuenta`,
        html: `
            <h1>Para confirmar tu registro ingresa al siguiente enlace</h1>

            <a href="http://localhost:5000/comprobarCuenta/${ usuarioNuevo.token }" style="padding:20px; background-color:green; color:#fff;">CLICK ACA PARA CONFIRMAR</a>
        `
    })

}


module.exports = {

    EmailConfirmacionRegistro

}

