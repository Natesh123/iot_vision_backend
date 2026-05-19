const mongoose = require('mongoose');
const Schema = mongoose.Schema;

const userlogintimeschema = new Schema({

    user_name: { type: String, required: false },
    device_name: { type: String, required: true },
    ip_address: { type: String, required: true },
    createdDate: { type: Date, default: Date.now },
    date:{ type: String, default: false },
    time:{ type: String, default: false },
    // logout_date:{ type: String, required: false },
    // logout_time:{ type: String, required: false},
    user_id: { type: String, required: true },
    type: { type: String, required: true },
    
});


userlogintimeschema.set('toJSON', { virtuals: true });


module.exports = mongoose.model('UserLoginTime', userlogintimeschema);

