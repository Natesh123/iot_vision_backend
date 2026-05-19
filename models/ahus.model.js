const mongoose = require('mongoose');
const Schema = mongoose.Schema;

const userschema = new Schema({
    ahudevice_id: { type: String, required: true },
	user_id: { type: String, required: true },
	device_name: { type: String, required: true },
	device_temp: { type: String, required: true },
	device_pressure: { type: String, required: true },
	device_humidity: { type: String, required: true },
	device_lastupdated : { type: Date, default: Date.now },
	device_state: { type: String, required: false ,default:"active"},
	device_min_temp: { type: String, required: false,default:"0" },
	device_max_temp: { type: String, required: false ,default:"0"},
	device_min_pressure: { type: String, required: false,default:"0" },
	device_max_pressure: { type: String, required: false,default:"0" },
	device_min_humidity: { type: String, required: false ,default:"0"},
	device_max_humidity: { type: String, required: false,default:"0" },
    created_at: { type: Date, default: Date.now }
    
});


userschema.set('toJSON', { virtuals: true });

module.exports = mongoose.model('Ahus', userschema);

