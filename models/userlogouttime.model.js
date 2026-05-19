const mongoose = require('mongoose');
const Schema = mongoose.Schema;

const userlogouttimeschema = new Schema({

    user_name: { type: String, required: false },
    device_name: { type: String, required: true },
    ip_address: { type: String, required: true },
    createdDate: { type: Date, default: Date.now },
    logout_date:{ type: String, required: true },
    logout_time:{ type: String, required: true },
    user_id: { type: String, required: false },
    
});


userlogouttimeschema.set('toJSON', { virtuals: true });


module.exports = mongoose.model('UserLogoutTime', userlogouttimeschema);

