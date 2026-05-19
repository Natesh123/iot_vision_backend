const mongoose = require('mongoose');
const Schema = mongoose.Schema;

const userschema = new Schema({
    _id: { type: String, required: true },
    title: { type: String, required: true },
    description: { type: String, required: true },
    country: { type: String, required: true },
    city: { type: String, required: true },
    state: { type: String, required:true },
    postal_code:{type: String, required:true },
    address1: { type: String, required: true },
    address2: { type: String, required: true },
    email: { type: String, required: true,unique:true },
    mobilenumber: { type: String, required: true },
    user_id: { type: String, required: false },
    isverified:{ type: Boolean, default: 1 }, //0- Verified 2 - Unverified
    isactive:{ type: Number, default:1 }, //0- Inactive 1- Active
    createdDate: { type: Date, default: Date.now }
    
});


userschema.set('toJSON', { virtuals: true });


module.exports = mongoose.model('Customer', userschema);

