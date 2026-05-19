const mongoose = require('mongoose');
const Schema = mongoose.Schema;

const userschema = new Schema({
    device_id: { type: String, required: true },
    user_id: { type: String, required: true },
    remark: { type: String, required: false },
	log_message: { type: String, required: true },
	email_status: { type: String, required: true, default:0 },
    device_temp: { type: String, required: true },
	device_humidity: { type: String, required: true },
	device_pressure: { type: String, required: false },
    created_at: { type: Date, default: Date.now }
    
});


userschema.set('toJSON', { virtuals: true });

module.exports = mongoose.model('Devicetemplogs', userschema);

