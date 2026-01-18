//Peticiones HTTP
const userService = require('../services/user.service');

const getUsers = (req, res) => {
    res.json(userService.getUsers());
};

const createUser = (req, res) => {
    const user = userService.createUser(req.body);
    res.status(201).json(user);
    
};

const updateUser = (req, res) => {
    const { id } = req.params;
    const data = req.body;

    const updatedUser = userService.updateUser(id, data);

    if (!updatedUser) {
        return res.status(404).json({
            message: 'Usuario no encontrado'
        });
    }

    res.json({
        message: 'Usuario actualizado',
        user: updatedUser
    });
};

const deleteUser = (req, res)=> {
    userService.deleteUser(req.params.id);

    res.status(200).json({
        message: 'Usuario eliminado correctamente'
    });
};

module.exports = { 
    getUsers, 
    createUser, 
    updateUser, 
    deleteUser
};