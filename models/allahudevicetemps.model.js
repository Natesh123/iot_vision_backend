const mongoose = require('mongoose');
const Schema = mongoose.Schema;

const userschema = new Schema({
    ahudevice_id: { type: String, required: true },
    user_id: { type: String, required: false },
    remark: { type: String, required: false },
    device_temp: { type: String, required: true },
	device_humidity: { type: String, required: true },
	device_pressure: { type: String, required: false },
    created_at: { type: Date,  required: true }
});


userschema.set('toJSON', { virtuals: true });

module.exports = mongoose.model('AllAhudevicetemps', userschema);

