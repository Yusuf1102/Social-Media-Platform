const express = require('express');
const authController = require('../controllers/auth.controller');

const authRouter = express.Router();

/**
 * @desc Register a new user
 * @route POST /api/auth/register
 * @access Public   
 */
authRouter.post('/register', authController.registerUserController) ;

/**
 * @desc Login a user
 * @route POST /api/auth/login
 * @access Public   
 */

authRouter.post('/login', authController.loginUserController) ;
 

module.exports = authRouter;
