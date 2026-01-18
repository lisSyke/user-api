const app = require('./app'); //Importa la app 

const PORT = 3000; //Define el puerto a usar

app.listen(PORT, () => { //Inicia el servidor con Listen
    console.log(`Servidor corriendo en http://localhost:${PORT}`);
});

//Arranca el servidor, para escuchar las peticiones