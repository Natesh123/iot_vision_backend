const config = require('../config.json');
const mongoose = require('mongoose');
mongoose.connect(process.env.MONGODB_URI || config.connectionString, { useUnifiedTopology: true, useNewUrlParser: true, useCreateIndex: true });
mongoose.Promise = global.Promise;

module.exports = {
    User: require('../models/user.model'),
    UserLoginTime: require('../models/userlogintime.model'),
    UserLogoutTime: require('../models/userlogouttime.model'),
    Counter: require('../models/counters.model'),
    Billcounter: require('../models/billcounters.model'),
    Customercounter: require('../models/customercounters.model'),
    Customer: require('../models/customer.model'),
    Devices: require('../models/devices.model'),
    Devicecounter: require('../models/devicecounters.model'),
    Assets: require('../models/assets.model'),
    Assetscounter: require('../models/assetscounters.model'),
    Assigns: require('../models/assigns.model'),
    Devicetemps: require('../models/devicetemps.model'),
    Devicetemplogs: require('../models/devicetemplogs.model'),
    AHUs: require('../models/ahus.model'),
    DeviceAHUtemplogs: require('../models/deviceahutemplogs.model'),
    Notifmailsettings: require('../models/notifmailsettings.model'),
    HVACs: require('../models/hvac.model'),
    DeviceHVACtemplogs: require('../models/devicehvactemplogs.model'),
    DashboardGrids: require('../models/dashboardgrids.model'),
    Dashboards: require('../models/typeofdashboards.model'),
    AllDevicetemps: require('../models/alldevicetemps.model'),
    AllAhuDevicetemps: require('../models/allahudevicetemps.model'),
    Notifmails: require('../models/notifmails.model'),
    Audit: require('../models/audit.model')

};
