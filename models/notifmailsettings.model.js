const mongoose = require('mongoose');
const Schema = mongoose.Schema;

const counterschema = new Schema({
    alarm_log_status: { type: String, required: true },
    email_status: { type:String, required: true },
    email_id:  { type:String, required: true },
    password:  { type:String, required: true }
});


counterschema.set('toJSON', { virtuals: true });


module.exports = mongoose.model('Notifmailsettings', counterschema);