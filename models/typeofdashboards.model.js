const mongoose = require('mongoose');
const Schema = mongoose.Schema;

const counterschema = new Schema({
    user_id: { type: String, required: false },
    dashboard_id: { type:String, required: false },
    dashboard_name:{type:String,required:false},
    createdDate: { type: Date, default: Date.now }
});


counterschema.set('toJSON', { virtuals: true });


module.exports = mongoose.model('Typeofdashboards', counterschema);