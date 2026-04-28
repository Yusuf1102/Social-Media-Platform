const userModel = require('../models/user.model');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');




/**
 * @desc Register a new user
 * @route POST /api/auth/register
 * @access Public   
 */

async function registerUserController(req, res) {

    const { username, email, password, bio, profileImage } = req.body;


    // Check if user already exists with the same username or email
    const isUserExistAlready = await userModel.findOne({
        $or: [
            { username },
            { email }
        ]
    });

     // If user already exists, return an error response
     if(isUserExistAlready){
        res.status(409).json({
            success: false,
            message: 'Username or email already exists'
        });
     }
        //Before creating a new user, hash the password using bcrypt
        const hash = await bcrypt.hash(password,10);

        // If user does not exist, create a new user
            const user = await userModel.create({
                username,
                email,
                password: hash,
                bio,
                profileImage
            });

        // Generate a JWT token for the newly registered user
            const token = jwt.sign({
                id: user._id,
                username: user.username,
                email: user.email
            }, process.env.JWT_SECRET);

        // Set the token in a cookie
            res.cookie('token', token);

        // Return a success response with the user data and token

        res.status(201).json({
            success: true,
            message: 'User registered successfully',
            user:{
                id: user._id,
                username: user.username,
                email: user.email, 
                bio: user.bio,
                profileImage: user.profileImage
            }
        });



}// end of register function

/**
 * @desc Login a user
 * @route POST /api/auth/login
 * @access Public
 */

async function loginUserController(req, res) {

        const { username,email, password} = req.body;

        // Find the user by username or email
        const user = await userModel.findOne({
            $or: [
                { username },
                { email }
            ]
        });

        // If user not found, return an error response
        if(!user){
            res.status(404).json({
                success: false,
                message: 'User not found'
            });
        }

        // Compare the provided password with the hashed password in the database
        const isPasswordMatch = await bcrypt.compare(password, user.password);  

        // If password does not match, return an error response
        if(!isPasswordMatch){
            res.status(401).json({
                success: false,
                message: 'Invalid password'
            });
        }

        // Generate a JWT token for the logged-in user
        const token = jwt.sign({
            id: user._id,
            username: user.username,
            email: user.email
        }, process.env.JWT_SECRET);

        // Set the token in a cookie
        res.cookie('token', token);

        // Return a success response with the user data and token
        res.status(200).json({
            success: true,
            message: 'User logged in successfully',
            user: {
                id: user._id,
                username: user.username,
                email: user.email,
                bio: user.bio,
                profileImage: user.profileImage
            }
        });



}// end of login function

module.exports = {
    registerUserController,
    loginUserController
}
