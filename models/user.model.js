const mongoose = require('mongoose');
const Schema = mongoose.Schema;

const userschema = new Schema({
    _id: {type: String, required: true},
    hash: { type: String, required: true },
    name: { type: String, required: false },
    first_name: { type: String, required: false },
    last_name: { type: String, required: false },
    email: { type: String, required: true,unique:true },
    mobilenumber: { type: String, required: true},
    createdDate: { type: Date, default: Date.now },
    verifytoken: { type: String, required:true},
    description:{type: String,required:false},
    user_id: { type: String, required: false },
    customer_id: { type: String, required: false },
    isverified:{type: Boolean, default: 0}, //0- Verified 2 - Unverified
    isactive:{type: Number, default:0}, //0- Inactive 1- Active
    activation_code:{type:String,required:false, default: ""},
    user_role:{type:String,required:false},
    lastvisited: { type: Date, default: Date.now }
    
});


userschema.set('toJSON', { virtuals: true });


module.exports = mongoose.model('User', userschema);

