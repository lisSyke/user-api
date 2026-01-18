//Validaciones
const userService=require('../services/user.service');


const validateUser = (req, res, next) => {
    const { name, email } = req.body;

    if (!name || !email) {
        return res.status(400).json({
            message: 'El nombre y el email son obligatorios'
        });
    }

    // Todo bien → seguimos
    next();
};

const findUser = (req, res, next) => {
    const {id} = req.params;

    const user = userService.getUserById(id);

    if (!user){
        return res.status(404).json({
            message: 'Usuario no encontrado'
        });
    }

    req.user = user;
    next();
};

module.exports = {validateUser, findUser};