const mongoose = require('mongoose');
const UserSchema = new mongoose.Schema({
    username:{
        type:String, 
        required:true,
        unique:true,
        trim:true,
        lowercase:true,
        minLength:[3, 'Username must be at least 3 characters long']
      },
        email:{
          type:String,
        required:true,
        unique:true,
        trim:true,
        lowercase:true,
        minLength:[11, 'email must be at least 11 characters long']
     },
          password:{
            type:String,
            required:true,
            minLength:[6, 'Password must be at least 6 characters long'],
            trim:true
          }
        });


        const user = mongoose.model('user', UserSchema);
        module.exports = user;