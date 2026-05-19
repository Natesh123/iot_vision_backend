const mongoose = require('mongoose');
const Schema = mongoose.Schema;

const userschema = new Schema({
    user_id: {type: String, required: true},
    name: { type: String, required: false },
    ip: { type: String, required: false },
    status: { type: String, required: true},
    Time: { type: Date, default: Date.now }
    
});


userschema.set('toJSON', { virtuals: true });


module.exports = mongoose.model('Audit', userschema);

