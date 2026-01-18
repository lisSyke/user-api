//Lógica de negocio, service

//Importar el modelo
const User = require('../models/user.model');
const users=[] //Simular una base de datos en memoria

const getUsers = () => { //Recibe el req y res
    return users; //Controla qué se envía como respuesta
};

const getUserById = (id) => {
    return users.find(u => u.id === Number(id));
};


//Mantiene la lógica de respuesta a las peticiones

//POST


//Definir el endpoint de post
const createUser = (data) => {
    const newUser = {
        id: users.length + 1,
        ...data
    };
    users.push(newUser);
    return newUser;
};

//PATCH

const updateUser = (id, data) => {
    const user = getUserById(id);

    if (!user) {
        return null;
    }

    if (data.name !== undefined) user.name = data.name;
    if (data.email !== undefined) user.email = data.email;

    return user;
};

//DELETE

const deleteUser = (id) => {
    const index = users.findIndex(u => u.id === Number(id));

    if (index === -1){
        return false;
    }

    users.splice(index, 1);
    return true;
};


//Devuelve la respuesta al cliente

module.exports = {
    getUsers,
    createUser,
    updateUser,
    deleteUser,
    getUserById
};