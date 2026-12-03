//Importar dependencias
const User = require("../models/user");

// acciones de prueba
const pruebaUser = (req, res) => {
    return res.status(200).send({
        message: "Mensaje enviado desde: controllers/user.js"
    });
}

// Regsitro de usuarios
const register = async (req, res) => {
    // Recoger datos de la peticion
    let params = req.body;

    // Comprobar que me llegan bien (+validacion)
    if(!params.name || !params.email || !params.password || !params.nick){
        return res.status(400).json({
            status: "error",
            message: "Faltan datos por enviar"
        })
    }
    // Crear objeto de usuario
    let userToSave = new User(params);
    
    //Control usuarios duplicados
    const existingUser = await User.find({ $or: [
        {email: userToSave.email.toLowerCase()},
        {nick: userToSave.nick.toLowerCase()}
    ]}).exec();

    if (existingUser) {
        return res.status(409).json({
            status: "error",
            message: "El email o el nick ya está registrado"
        });
    }

    if(users && users.length >= 1){
        return res.status(200).send({
            status: "success",
            message: "El usuario ya existe"
        })
    }

    //Cifrar la contraseña

    // Guardar usuario en la bdd

    // Devolver el resultado

    return res.status(200).json({
        status: "success",
        message: "Accion de registro de usuarios",
        userToSave
    });
}



// Exportar acciones

module.exports = {
    pruebaUser,
    register
}