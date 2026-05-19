const mongoose = require('mongoose');
const Schema = mongoose.Schema;

const counterschema = new Schema({
    user_id: { type: String, required: false },
    grid_id: { type:String, required: false },
    dashboard_id: {type:String,required: false},
    grid_data: {type:Array,required: false},
    rows: { type:String, required: false },
    cols: { type:String, required: false },
    x: { type:String, required: false },
    y: { type:String, required: false },
    type:{type:String,required:false},
    createdDate: { type: Date, default: Date.now }
});


counterschema.set('toJSON', { virtuals: true });


module.exports = mongoose.model('Dashboardgrids', counterschema);