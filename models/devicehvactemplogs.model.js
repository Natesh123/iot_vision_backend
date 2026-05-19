const mongoose = require('mongoose');
const Schema = mongoose.Schema;

const userschema = new Schema({
    device_id: { type: String, required: true },
    user_id: { type: String, required: true },
	log_message: { type: String, required: true },
    created_at: { type: Date, default: Date.now }
    
});


userschema.set('toJSON', { virtuals: true });

module.exports = mongoose.model('Devicehvactemplogs', userschema);

