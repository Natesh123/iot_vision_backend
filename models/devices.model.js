const mongoose = require('mongoose');
const Schema = mongoose.Schema;

const userschema = new Schema({
    _id: { type: String, required: true },
    name: { type: String, required: false },
    device_type:{type: String,required:false},
    label: { type: String, required: false },
    description: { type: String, required: false },
    isverified:{type: Boolean, default: 0}, //0- Verified 2 - Unverified
    isactive:{type: Number, default:0}, //0- Inactive 1- Active
    user_id: { type: String, required: false },
    created_at: { type: Date, default: Date.now }
    
});


userschema.set('toJSON', { virtuals: true });

module.exports = mongoose.model('Devices', userschema);

