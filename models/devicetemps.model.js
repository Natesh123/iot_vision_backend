const mongoose = require('mongoose');
const Schema = mongoose.Schema;

const userschema = new Schema({
    device_id: { type: String, required: true },
	user_id: { type: String, required: true },
	room_id: { type: String, required: true },//1-UNIT 3 REGULATORY,2-UNIT 1,3-QUALITY CONTROL AREA
	group_id: { type: String, required: false },//1-RAW MATERIAL STORE,2-FINISHED GOODS STORE,3-LIQUID MANUFACTURING,4-OINTMENT MANUFACTURING,5-TABLET AREA,6-PACKING,7-FILLING,8-PRIMARY PACKING
	device_name: { type: String, required: true },
	device_ref_name: { type: String, required: false },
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

module.exports = mongoose.model('Devicetemps', userschema);

