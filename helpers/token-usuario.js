

const generarTokenString = () => {

    return Math.random().toString(32).substring(2) + Date.now().toString()    


}


module.exports = {
    
    generarTokenString
}