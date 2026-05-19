const mongoose = require('mongoose');
const Schema = mongoose.Schema;

const counterschema = new Schema({
    email_id:  { type:String, required: true }
});


counterschema.set('toJSON', { virtuals: true });


module.exports = mongoose.model('NotifEmailsList', counterschema);