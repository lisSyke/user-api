const express = require('express'); //Crea la aplicación Express
const userRoutes = require('./routes/user.routes');

const app = express();

app.use(express.json()); //Habilita JSON lo lee

//rutas
app.use('/api/users', userRoutes); //Conecta las rutas

module.exports = app;

//Configura la aplicación Express y conecta rutas

