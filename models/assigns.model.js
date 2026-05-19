const mongoose = require('mongoose');
const Schema = mongoose.Schema;

const userschema = new Schema({
    user_id: { type: String, required: false },
    customer_id:{type: String,required:false},
    asset_id: { type: String, required: false },
    device_id: { type: String, required: false },
    created_at: { type: Date, default: Date.now }
    
});


userschema.set('toJSON', { virtuals: true });

module.exports = mongoose.model('Assigns', userschema);

