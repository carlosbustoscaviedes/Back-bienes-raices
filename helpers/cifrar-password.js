

//importamos bcript
const bcrypt = require('bcrypt');


//cifrar contraseña

const cifrarPassword = async(usuarioPass) => {

    if( !usuarioPass ){

        throw Error('no hay password')
    }


    // si existe
    try{

        const vueltas = await bcrypt.genSalt(10);
        const cifrar  = await bcrypt.hash( usuarioPass, vueltas)

        return cifrar

    }catch(error){

        console.log(error)

    }
    
}


module.exports = {
    
    cifrarPassword
}
