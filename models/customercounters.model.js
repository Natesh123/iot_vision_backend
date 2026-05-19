const mongoose = require('mongoose');
const Schema = mongoose.Schema;



const counterschema = new Schema({
    _id: { type: String, required: true },
    sequence_value: { type:Number, required: true }
});


counterschema.set('toJSON', { virtuals: true });


module.exports = mongoose.model('Customercounter', counterschema);