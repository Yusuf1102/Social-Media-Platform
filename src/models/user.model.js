const mongoose = require('mongoose');

const userSchema = new mongoose.Schema({
    username:{
        type: String,
        required: [ true, 'Username is required'],
        unique: [true, 'Username already exists']
    },
    email:{
        type: String,
        required: [true, 'Email is required'],
        unique: [true, 'Email already exists']
    },
    password:{
        type: String,
        required: [true, 'Password is required']
    },
    bio:{
        type: String,
        default: 'No bio available'
    },
    profileImage:{
        type: String,
        default: 'https://imagekit.io/dashboard/media-library/detail/69f073475c7cd75eb8a6a504'
    },
    
}, { timestamps: true });

const userModel = mongoose.model('users', userSchema);
module.exports = userModel;