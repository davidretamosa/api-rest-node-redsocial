// Importar dependencias
const connection = require("./database/connnection")
const express = require("express");
const cors = require("cors");

//Mensaje de bienvenida
console.log("API NODE para red social arrancada")

// Conexion a bdd
connection();

//Crear servidor node
const app = express();
const puerto = 3900;

//Configurar cors
app.use(cors());

// Convertir los datos del body a objetos JSON 
app.use(express.json());
app.use(express.urlencoded({extended: true}))

// Cargar conf rutas
const UserRoutes = require("./routes/user");
const PublicationRoutes = require("./routes/publication");
const FollowRoutes = require("./routes/follow");

app.use("/api/user", UserRoutes);
app.use("/api/publication", PublicationRoutes);
app.use("/api/follow", FollowRoutes);


//ruta de prueba
app.get("/ruta-prueba", (req, res) => {
    return res.status(200).json(
        {
            "id": 1,
            "nombre": "David",
        }
    );
})

// Poner el server a escuchar peticiones http

app.listen(puerto, () => {
    console.log("Servidor corriendo en el puerto", puerto);

});