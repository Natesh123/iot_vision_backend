const mongoose = require('mongoose');
const Schema = mongoose.Schema;

const userschema = new Schema({
    ahudevice_id: { type: String, required: true },
    user_id: { type: String, required: true },
    remark: { type: String, required: false },
    device_temp: { type: String, required: true },
    device_humidity: { type: String, required: true },
	log_message: { type: String, required: true },
    created_at: { type: Date, default: Date.now }
    
});


userschema.set('toJSON', { virtuals: true });

module.exports = mongoose.model('Deviceahutemplogs', userschema);

