// Rutas relacionadas con usuarios.
// Este archivo solo define endpoints y delega la lógica al controller.

const express = require('express');
const router = express.Router();
const userController = require('../controllers/user.controller');
const {validateUser, findUser} = require('../middlewares/validateUser.middleware');


//Define el endpoint de get
router.get('/', userController.getUsers); 
//Redirige la petición al controller correspondiente

//Define la ruta del post
router.post('/', validateUser, userController.createUser);

//Ruta del patch
router.patch('/:id', findUser, userController.updateUser);

//Ruta del delete
router.delete('/:id', findUser, userController.deleteUser);

module.exports = router;

//Define las rutas y delega la lógica al controller