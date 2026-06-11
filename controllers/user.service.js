const config = require('../config.json');
const jwt = require('jsonwebtoken');
const bcrypt = require('bcryptjs');
const db = require('../_helpers/db');
var xml2js = require('xml2js');
const parser = new xml2js.Parser({ attrkey: "ATTR" });
var jsonxml = require('jsontoxml');
// var parser = require('xml2json');
var multer = require('multer');
var fs = require('fs');
const moment = require('moment');
const User = db.User;
const UserLoginTime = db.UserLoginTime;
const Counter = db.Counter;
const BillCounter = db.Billcounter;
const CustomerCounter = db.Customercounter;
const Devicecounter = db.Devicecounter;
const Assetscounter = db.Assetscounter;
const Customer = db.Customer;
const Devices = db.Devices;
const Assets = db.Assets;
const Assigns = db.Assigns;
const Devicetemps = db.Devicetemps;
const Devicetemplogs = db.Devicetemplogs;
const DeviceAHUtemplogs = db.DeviceAHUtemplogs;
const AHUs = db.AHUs;
const Notifmailsettings = db.Notifmailsettings;
const Audit = db.Audit;
const HVAC = db.HVACs;
const DeviceHVACtemplogs = db.DeviceHVACtemplogs;
const DashboardGrids = db.DashboardGrids;
const Dashboard = db.Dashboards;
const AllDevicetemps = db.AllDevicetemps;
const AllAhuDevicetemps = db.AllAhuDevicetemps;
const Notifmails = db.Notifmails;
var nodemailer = require('nodemailer');
var generatePassword = require('password-generator');
var randtoken = require('rand-token');
var transporter = nodemailer.createTransport({
    service: 'gmail',
    auth: {
           user: 'hms2k19@gmail.com',
           pass: 'vidyate2019'
       },
       tls: {
            rejectUnauthorized: false
       } 
   });

   
NODE_TLS_REJECT_UNAUTHORIZED='0';

module.exports = {
    authenticate,
    create,
    logInfo,
    dateWiseLogInfo,
    verify,
    changePassword,
    updateEmailSettings,
    getNotificationEmails,
    deleteNotificationEmails,
    addNotificationEmails,
    //customer
    addCustomer,
    getCustomer,
    updateCustomer,
    deleteCustomer,
    //Assets
    addAssets,
    getAssets,
    updateAssets,
    deleteAssets,
    //Devices
    addDevices,
    getDevices,
    updateDevices,
    deleteDevices,

    //Assign Customers,assets,devices
    userAssign,
    
    //User Add Tempratures in Devices
    addDeviceTemp,
    DemoInsert,
    updateDeviceConf,
    dashboardData,
    dashboardIndiData,
    addDeviceTempLog,
    updateDeviceTempLog,
    updateAlaramDeviceTempLog,
    getDeviceTempLog,

    addAuditLog,
    getAuditLog,
    //QCA UPDATE CALL
    updateQCATemp,
    demoQCAInsert,

    //AHU
    addAHU,
    updateAHU,
    dashboardAHUData,
    dashboardAHUIndiData,
    addAHUDeviceTempLog,
    updateAHUDeviceTempLog,
    getAHUDeviceTempLog,

    //User Add HVAC
    addHVAC,
    updateHVAC,
    dashboardHVACData,
    dashboardHVACIndiData,
    addHVACDeviceTempLog,
    getHVACDeviceTempLog,

    //Dashboard Grid
    addDashboardGrid,
    getDashboardGridData,
    deleteDashboardGrid,

    //Dashboard
    addDashboard,
    getDashboard,
    updateDashboard,
    deleteDashboard,
    //Setting
    updateMailOrNotiStatus,
    getMailOrNotiStatus,

    //Report
    dateWiseLogMsgReport,
    indLogMsgReport,
    //Export EHR
    exportEHR,
    exportMedicalRecords,
    getMedicalrecordQuestions,
    importXmlEHR,
    importXmlMedical,

    //Dashboard
    getAllSensor,
    getIndSensor,
    updateSensorDetails
};

var storage = multer.diskStorage({ //multers disk storage settings
    destination: function (req, file, cb) {
        cb(null, './uploads/')
    },
    filename: function (req, file, cb) {
        var datetimestamp = Date.now();
        console.log(req);
        cb(null, file.fieldname + '-' + datetimestamp + '.' + file.originalname.split('.')[file.originalname.split('.').length -1])
        
    }
});

var upload = multer({ //multer settings
                storage: storage,
                fileFilter : function(req, file, callback) { //file filter
                    if (['xml'].indexOf(file.originalname.split('.')[file.originalname.split('.').length-1]) === -1) {
                        return callback(new Error('Wrong extension type'));
                    }
                    callback(null, true);
                }
            }).single('file');


//User Login
async function authenticate({ email, password,device_name,ip_address}) {    
    console.log("hi")
    console.log(bcrypt.hashSync(password, 10));
    const user = await User.findOne({ email });
    
    // var user_name = ({username: email.toString()});
    // console.log("username",user_name);
    // var device_name = ({device_name});
// var device_name = ({device_name:device_name.toString()});
// console.log("devicename",device_name);
// var ip_address = ({ip_address:ip_address.toString()});
// console.log("ipaddress",ip_address);

    if(user!=null){
        console.log(bcrypt.compareSync(password, user.hash))
        if (user && bcrypt.compareSync(password, user.hash)) {
            if(user.isverified==true){
                var conditions = { "email": user.email};
                var update = { "lastvisited":moment().toDate()};
                var  options = { multi: true };
        
                User.updateOne(conditions, update, options, function(err, numAffected){
                    console.log(err)
                    console.log(numAffected)
                    if(numAffected>0){
                    //    return  "Verified successfully";
                    }else{
                    //   return  "Please try again";
                    }
                })

            const { hash, ...userWithoutHash } = user.toObject();
            const token = jwt.sign({ sub: user.id }, config.secret);
            console.log("userid",user.id);
            var json = {
                "user_name": email,
                "user_id" : user.id,
                "device_name": device_name, 
                "ip_address" : ip_address,
                "date" : moment().format('DD-MM-YYYY'),
                "time" : moment().format('HH:mm:ss'),
                "type" : "1"
             }
              console.log("json",json)
              const userlogintime = new UserLoginTime(json);
              userlogintime.save();
            return {
                ...userWithoutHash,
                token
            };
            }else{
                return "account_not_verified"
            }
            
        }else{
            return "invalid_username_password"
        }
    }else{
        return "invalid_user"
    }
    
}
//User Loginfo
async function logInfo(callback) {
return await 
// UserLoginTime.find().exec(function(err, data) {
//     if (err) throw err;

    UserLoginTime.aggregate([
        {$match:{ }},
        { $lookup:
           {
             from: 'users',
             localField: 'user_id',
             foreignField: '_id',
             as: 'loginusersdetails'
           }
         }
        ]).exec(function(err, data) {
        if (err) throw err;
        callback(data);
    }); 
    //callback(data);
//});

}

// User Registeration
async function create(userParam,callback) {

    user_exist = [];
    var condition = {email: userParam.email.toString()};

    await User.findOne(condition).then((data) => {
        user_exist = data;
    });    
    console.log(user_exist);
    
    // Validate Email
    if (user_exist == null) {
        const user = new User(userParam);

        var verifytoken = randtoken.generate(16);
                 
            getNextSequenceValue("productid",function(incid){
    
            user._id = incid;
            user.hash = bcrypt.hashSync(userParam.password, 10);
            user.verifytoken = verifytoken;
            const token = jwt.sign({ sub: user.id }, config.secret);
    
            // Save user
            user.save();
            
            const mailOptions = {
                    from: 'hms2k19@gmail.com', 
                    to: userParam.email, 
                    subject: 'Activation email', 
                    html: '<p>Thank you for your registration.  Please click the below link to activate your account. <br> <a href="http://192.168.0.109:4001/serviceapi/verify?token='+verifytoken+'">Click here</a> <br> <br> Please find below the login credentials.<br>Email:'+userParam.email+'<br> Password:'+userParam.password+'</p>'
                    };
    
            transporter.sendMail(mailOptions, function (err, info) {
                if(err)
                    console.log(err)
                else
                    console.log(info);
    
                    transporter.close();
                });
    
                
                callback(token);
            });    
        
    } else{
        
        callback('user_exist');
    }
    
   
}

// async function changePassword(req,callback) {
//     let user;
//     await User.findOne({"email":req.email}).exec(function(err,data){
//         console.log(data)
//     });
//     console.log(user)
//     let responceType = {} ;
//     if (user){
        
//             console.log("ok" )
//             user.hash = bcrypt.hashSync(req.password, 10);
//             user.save();
//             responceType.message = 'Password Changed Successfully'
//             responceType.status = 'success'
        
//     }else{
//         responceType.message = 'Invalid User'
//         responceType.status = 'failiure'
//     }
//     callback(responceType);
// }



async function changePassword(req,callback) {
    const password =req.current_pass;
    var findqry = { email:req.username}

    User.findOne(findqry).exec(function(err, data) {
        if (err) throw err;
         
        if(data != null){
            const old_pass = data.hash;
        console.log(old_pass);
        if(bcrypt.compareSync(password.toString(), old_pass)){

            hashvalue1 = bcrypt.hashSync(req.new_pass, 10);
            var conditions = { _id:data._id };
            var update = { $set: {hash: hashvalue1} };
            var  options = { multi: true };

            User.updateOne(conditions, update, options).exec().then((data) => {
            callback("success");
            })
            
        } else{
           callback("Invalid Username");
        }
       } else{
           callback("Invalid Username");
        }
        
    });

}

//Update Email Settings
async function updateEmailSettings(req,callback) {

    console.log(req);
    var conditions = req._id;
    var update = {"email_id":req.email_id,"password":req.password};
    var  options = {multi:true};

    Notifmailsettings.findByIdAndUpdate(conditions, update, options).exec().then((data) => {
        callback('success');
    })

}


//Add Notification Emails
async function addNotificationEmails(req,callback) {

    const notifmail = new Notifmails(req);
    notifmail.save();
    callback('sucess');

}

//Get Notification Emails
async function getNotificationEmails(req,callback) {

    return await Notifmails.find({}).exec(function(err, data) {
        if (err) throw err;
         console.log(data);
        callback(data);
    });

}


//Delete Notification Emails
async function deleteNotificationEmails(req,callback) {

    await Notifmails.deleteOne(req);
    callback("sucess");
}




//Verify link
async function verify(token) {
    console.log("verify called")
    var conditions = { verifytoken:token  };
    var update = { verifytoken: "",isverified:true};
    var  options = { multi: true };
    console.log(conditions)
    User.updateOne(conditions, update, options, function(err, numAffected){
        console.log(err)
        console.log(numAffected)
        if(numAffected>0){
            return  "Verified successfully";
        }else{
            return  "Please try again";
        }
    })    
}


//User Add Customer 
async function addCustomer(userParam,callback) {
    user_exist = [];
    var condition = {email: userParam.email.toString()};
    await Customer.findOne(condition).then((data) => {
        user_exist = data;
    });    
    console.log(user_exist);
    // Validate Email
    if (user_exist == null) {
        const customer = new Customer(userParam);
        getcustomerNextSequenceValue("productid",function(incid){
            customer._id = incid;
            // Save user
            customer.save();
            callback('sucess');
        });    
        
    } else{
        callback('user_exist');
    }
}

//Get Customer List
async function getCustomer(req,callback) {
    
    return await Customer.find(req).exec(function(err, data) {
        if (err) throw err;
         console.log(data);
        callback(data);
    });
}

//Customer Details Update
async function updateCustomer(req,callback) {
    
    console.log(req);
    var conditions = req._id;
    var update = req.updateObj;
    var  options = {multi:true};

    Customer.findByIdAndUpdate(conditions, update, options).exec().then((data) => {
            callback(data);
     })

}

//delete Customer
async function deleteCustomer(req,callback) {
    await Customer.deleteOne(req);
    callback("sucess") 
}

//User Add Customer 
async function addDevices(userParam,callback) {
    // 
    const devices = new Devices(userParam);
    getDeviceNextSequenceValue("productid",function(incid){
        console.log(incid)
        devices._id = incid;
        // Save user
        console.log("obj data"+devices)
        console.log("userparm"+userParam)
        devices.save();
        callback('sucess');
    });    
        
}

//Get Devices List
async function getDevices(req,callback) {
    
    Devices.aggregate([
        {$match:req},
        { $lookup:
           {
             from: 'assigns',
             localField: '_id',
             foreignField: 'device_id',
             as: 'Assigndetails'
           }
         }
        ]).exec(function(err, data) {
        if (err) throw err;
        //console.log("ano"+data[0])
        callback(data);
    });
}

//Devices Details Update
async function updateDevices(req,callback) {
    
    console.log(req);
    var conditions = req._id;
    var update = req.updateObj;
    var  options = {multi:true};

    Devices.findByIdAndUpdate(conditions, update, options).exec().then((data) => {
            callback(data);
     })

}

//delete Devices
async function deleteDevices(req,callback) {
    console.log(req);
    await Devices.deleteOne(req);
    callback("sucess") 
}

//User Add Assets 
async function addAssets(userParam,callback) {
    // 
    const assets = new Assets(userParam);
    getAssetsNextSequenceValue("productid",function(incid){
        console.log(incid)
        assets._id = incid;
        // Save user
        assets.save();
        callback('sucess');
    });    
        
}

//Get Assets List
async function getAssets(req,callback) {
    
    return await Assets.find(req).exec(function(err, data) {
        if (err) throw err;
         console.log(data);
        callback(data);
    });
}

//Assets Details Update
async function updateAssets(req,callback) {
    
    console.log(req);
    var conditions = req._id;
    var update = req.updateObj;
    var  options = {multi:true};

    Assets.findByIdAndUpdate(conditions, update, options).exec().then((data) => {
            callback(data);
     })
}

//delete Assets
async function deleteAssets(req,callback) {
    console.log(req);
    await Assets.deleteOne(req);
    callback("sucess") 
}


//Group Of Assign Call 
async function userAssign(userParam,callback) {
    // console.log(userParam)
    const assigns = new Assigns(userParam);
    // Save user
    assigns.save();
    callback('sucess');        
}




//User Add Tempratures in Devices (Devicetemps table)
async function addDeviceTemp(req,callback) {
    user_exist = [];
    var condition = {device_id: req.device_id};

    await Devicetemps.findOne(condition).then((data) => {
        user_exist = data;
    });    

    // if (user_exist == null) {
    // const devicetemps = new Devicetemps(req.updateObj);
    // // Save user
    // devicetemps.save();
    // callback('sucess');
    // } else{
        var conditions = user_exist._id;
        const nDate = new Date().toLocaleString({
              timeZone: 'Asia/Calcutta'
        });


        req.updateObj.device_lastupdated = new Date(nDate);
        var update = req.updateObj ;
        var  options = {multi:true};
        console.log("upob"+update);
        console.log(new Date(nDate));

        await Devicetemps.findByIdAndUpdate(conditions, update,options).exec().then((data) => {
            callback('updated');
        })
        
        var device_condition = {device_id: req.device_id};

        await AllDevicetemps.findOne(device_condition).sort({"_id":-1}).then((data) => {
            device_data = data;
        });    
        
        if(device_data == null){
            req.updateObj.device_id = req.device_id;
            req.updateObj.created_at = new Date(nDate)
            const alldevicetemp = new AllDevicetemps(req.updateObj);
            alldevicetemp.save();
        }else{

            var firstDate = new Date(device_data.created_at);
            var secondDate = new Date();
            req.updateObj.created_at = Date.now();
            var diffDays =  secondDate - firstDate;
            var diffInHours = diffDays/1000/60;
            
            if(Math.round(diffInHours) >= 60){
                req.updateObj.device_id = req.device_id;
                req.updateObj.created_at = new Date(nDate);
                const alldevicetemp = new AllDevicetemps(req.updateObj);
                alldevicetemp.save();
            }    
        }

    // }
}



async function addDeviceTempGet(req,callback) {
    user_exist = [];
    var condition = {device_id: req.query.device_id };

    await Devicetemps.findOne(condition).then((data) => {
        user_exist = data;
    });    

    // if (user_exist == null) {
    // const devicetemps = new Devicetemps(req.updateObj);
    // // Save user
    // devicetemps.save();
    // callback('sucess');
    // } else{
        var conditions = user_exist._id;
        const nDate = new Date().toLocaleString({
              timeZone: 'Asia/Calcutta'
        });


        //req.updateObj.device_lastupdated = new Date(nDate);
        var update = { device_temp: req.query.device_temp,
                    device_pressure: req.query.device_pressure,
                    device_humidity: req.query.device_humidity,
                    device_lastupdated: new Date(nDate)
        };
        //var update = req.updateObj ;
        var  options = {multi:true};
        console.log("upob"+update);
        console.log(new Date(nDate));

        await Devicetemps.findByIdAndUpdate(conditions, update,options).exec().then((data) => {
            callback('updated');
        })
        
        var device_condition = {device_id: req.query.device_id};

        await AllDevicetemps.findOne(device_condition).sort({"_id":-1}).then((data) => {
            device_data = data;
        });    
        
        if(device_data == null){
            var updatenew = { 
                    device_id: req.query.device_id,
                    device_temp: req.query.device_temp,
                    device_pressure: req.query.device_pressure,
                    device_humidity: req.query.device_humidity,
                    created_at: new Date(nDate)
            };
           // req.updateObj.device_id = ;
            const alldevicetemp = new AllDevicetemps(updatenew);
            alldevicetemp.save();
            callback('updated');
        }else{

            var firstDate = new Date(device_data.created_at);
            var secondDate = new Date();
            req.updateObj.created_at = Date.now();
            var diffDays =  secondDate - firstDate;
            var diffInHours = diffDays/1000/60;
            
            if(Math.round(diffInHours) >= 60){
                  var updatenew = { 
                    device_id: req.query.device_id,
                    device_temp: req.query.device_temp,
                    device_pressure: req.query.device_pressure,
                    device_humidity: req.query.device_humidity,
                    created_at: new Date(nDate)
                };
                //req.updateObj.device_id = req.device_id;
                const alldevicetemp = new AllDevicetemps(updatenew);
                alldevicetemp.save();
                callback('updated');
            }    
        }

    // }
}



//User Add Tempratures in Devices (Devicetemps table)
async function DemoInsert(req,callback) {
       
         const updateObj = {

            device_id : req.device_id,
            user_id : "2",
            device_temp : req.updateObj.device_temp,
            device_pressure: req.updateObj.device_pressure,
            device_humidity: req.updateObj.device_humidity,
            remark : "",
            created_at: new Date(req.sdate)
       } 
    
       
            const alldevicetemp = new AllDevicetemps(updateObj);
            alldevicetemp.save();
            callback('updated');
            
}
/*//Get Assets List
async function getDeviceTemp(req,callback) {
    
    return await Devicetemps.find(req).exec(function(err, data) {
        if (err) throw err;
         console.log(data);
        callback(data);
    });
}*/

//DeviceTemp Details Update 
async function updateDeviceConf(req,callback) {
    
    console.log(req);
     user_exist = [];
    var condition = {device_id: req.device_id};
    var update = req.updateObj;
    var  options = {multi:true};

    await Devicetemps.findOne(condition).then((data) => {
        user_exist = data;
    });

    Devicetemps.findByIdAndUpdate(user_exist._id, update, options).exec().then((data) => {
            callback(data);
     })
}

//QCA UPDATE CALL
async function updateQCATemp(req) {
    console.log("verify called"+req.query);

    var conditions = { device_id:req.query.device_id };
    if(req.query.device_id <= 70 && req.query.device_id >= 78){
        var update = { device_temp: req.query.device_temp,
                       device_lastupdated: Date.now()
                   };
    }else{
        var update = {  device_temp: req.query.device_temp,
                        device_pressure: req.query.device_pressure,
                        device_humidity: req.query.device_humidity,
                        device_lastupdated: Date.now()
                    };
    }
    var  options = { multi: true };
    console.log(conditions)

    var device_condition = {device_id: req.query.device_id };

    await AllDevicetemps.findOne(device_condition).sort({"_id":-1}).then((data) => {
        device_data = data;
    });    

   
    if(device_data == null){

     if(req.query.device_id <= 70 && req.query.device_id >= 78){
         const updateObj = {

            device_id : req.query.device_id,
            user_id : "2",
            device_temp : req.query.device_temp,
            remark : "",
            created_at: new Date()
       }

        const alldevicetemp = new AllDevicetemps(updateObj);
        alldevicetemp.save();
     } else{

          const updateObj = {

            device_id : req.query.device_id,
            user_id : "2",
            device_temp : req.query.device_temp,
            device_pressure: req.query.device_pressure,
            device_humidity: req.query.device_humidity,
            remark : "",
            created_at: new Date()
       } 
        const alldevicetemp = new AllDevicetemps(updateObj);
        alldevicetemp.save();
     }

       

    }else{

        if(req.query.device_id <= 70 && req.query.device_id >= 78){
         const updateObj = {

            device_id : req.query.device_id,
            user_id : "2",
            device_temp : req.query.device_temp,
            remark : "",
            created_at: new Date()
       }

         var firstDate = new Date(device_data.created_at);
        var secondDate = new Date();
        var diffDays =  secondDate - firstDate;
        var diffInHours = diffDays/1000/60;

        if(Math.round(diffInHours) >= 60){
            const alldevicetemp = new AllDevicetemps(updateObj);
            alldevicetemp.save();
        }    

     } else{

          const updateObj = {

            device_id : req.query.device_id,
            user_id : "2",
            device_temp : req.query.device_temp,
            device_pressure: req.query.device_pressure,
            device_humidity: req.query.device_humidity,
            remark : "",
            created_at: new Date()
       } 

        var firstDate = new Date(device_data.created_at);
        var secondDate = new Date();
        var diffDays =  secondDate - firstDate;
        var diffInHours = diffDays/1000/60;

        if(Math.round(diffInHours) >= 60){
            const alldevicetemp = new AllDevicetemps(updateObj);
            alldevicetemp.save();
        }    
     }

      
    }

    Devicetemps.updateOne(conditions, update, options, function(err, numAffected){
        console.log("err"+err)
        console.log("count"+numAffected)
        if(numAffected>0){
            return  "Update successfully";
        }else{
            return  "Please try again";
        }
    })    
}


//QCA UPDATE CALL
async function demoQCAInsert(req) {

    var device_condition = {device_id: req.query.device_id };

    await AllDevicetemps.findOne(device_condition).sort({"_id":-1}).then((data) => {
        device_data = data;
    });    

   
     if(req.query.device_id <= 70 && req.query.device_id >= 78){
         const updateObj = {

            device_id : req.query.device_id,
            user_id : "2",
            device_temp : req.query.device_temp,
            remark : "",
            created_at: new Date(req.query.sdate)
       }

        const alldevicetemp = new AllDevicetemps(updateObj);
        alldevicetemp.save();
     } else{

          const updateObj = {

            device_id : req.query.device_id,
            user_id : "2",
            device_temp : req.query.device_temp,
            device_pressure: req.query.device_pressure,
            device_humidity: req.query.device_humidity,
            remark : "",
            created_at: new Date(req.query.sdate)
       } 
        const alldevicetemp = new AllDevicetemps(updateObj);
        alldevicetemp.save();
     }

}

//Fetch Dasboard data in asset based
async function dashboardData(req,callback){

    if(req.group_id == "0"){
        qry = {room_id:req.room_id}
    }else{
        qry = {room_id:req.room_id,group_id:req.group_id}
    }
        return await Devicetemps.find(qry).exec(function(err, data) {
         if (err) throw err;
         console.log(data);
         callback(data);
        });
}

//Fetch Dasboard Indivitual data
async function dashboardIndiData(req,callback){

    return await Devicetemps.find(req).exec(function(err, data) {
        if (err) throw err;
         console.log(data);
        callback(data);
    });
}


//Add Audit Logs
async function addAuditLog(req,callback) {
    console.log("req",req);
    var username = req.user_name;
    var devicename = req.device_name;
    var ipaddress = req.ip_address;
    console.log("devicename",devicename)
    const auditlog = new Audit(req);
        // Save user
        auditlog.save();
        var json = {
            "user_name" : username,
            "user_id" : req.user_id,
            "device_name" : devicename,
            "ip_address" : ipaddress,
            "date" : moment().format('DD-MM-YYYY'),
            "time" : moment().format('HH:mm:ss'),
            "type" : "2"
        }
        const userlogintime = new UserLoginTime(json);
        userlogintime.save();
        callback('sucess');        
}

//User Add Tempratures Log in Devices (Devicetemplogs table)
async function addDeviceTempLog(req,callback) {

    const devicetemplogs = new Devicetemplogs(req);
        // Save user
        devicetemplogs.save();
        callback('sucess');        
}

//Get Get Audit log
async function getAuditLog(req,callback){

    return await Audit.find({}).exec(function(err, data) {
     if (err) throw err;
     console.log(data);
     callback(data);
    });
}

//User Update Tempratures Log Remark in Devices (Devicetemplogs table)
async function updateDeviceTempLog(req,callback) {
    //console.log(req);
    
    var update = req.updateObj;
    var  options = {multi:true};
  
  AllDevicetemps.findByIdAndUpdate(req._id, update, options).exec().then((data) => {
            callback(data);
    })    
}


//User Update Tempratures Log Remark in Devices (Devicetemplogs table)
async function updateAlaramDeviceTempLog(req,callback) {
    //console.log(req);
    
    var update = req.updateObj;
    var  options = {multi:true};
  
  Devicetemplogs.findByIdAndUpdate(req._id, update, options).exec().then((data) => {
            callback(data);
    })    
}

//Fetch Tempratures log msg data
async function getDeviceTempLog(req,callback){

    Devicetemplogs.aggregate([
        {$sort:{"_id":-1}},
        {$limit: 1000},
        { $lookup:
           {
             from: 'devicetemps',
             localField: 'device_id',
             foreignField: 'device_id',
             as: 'devicedetails'
           }
         }
        ]).exec(function(err, data) {
        if (err) throw err;
        callback(data);
      
    });
   /* return await Devicetemplogs.find(req).exec(function(err, data) {
        if (err) throw err;
         console.log(data);
        callback(data);
    });*/    
}


//AHU Datas
//User Add AHU (AHU table)
async function addAHU(req,callback) {
     //console.log("aalldadatata"+req)
    user_exist = [];
    var condition = {ahudevice_id: req.ahudevice_id};

    await AHUs.findOne(condition).then((data) => {
        user_exist = data;
    });    

    if (user_exist == null) {
    const Ahus = new AHUs(req.updateObj);
    // Save user
    Ahus.save();
    callback('sucess');
    } else{
        var conditions = user_exist._id;
        req.updateObj.device_lastupdated = Date.now();
        var update = req.updateObj ;
        var  options = {multi:true};
        console.log("upob"+update);

        const allahuhudevicetemps = new AllAhuDevicetemps(req.updateObj);
        allahuhudevicetemps.save();
        
        AHUs.findByIdAndUpdate(conditions, update,options).exec().then((data) => {
            callback('updated');
        })
    }
}
//AHU Details Update 
async function updateAHU(req,callback) {
    
    console.log(req);
     user_exist = [];
    var condition = {ahudevice_id: req.ahudevice_id};
    var update = req.updateObj;
    var  options = {multi:true};

    await AHUs.findOne(condition).then((data) => {
        user_exist = data;
    });

    AHUs.findByIdAndUpdate(user_exist._id, update, options).exec().then((data) => {
            callback(data);
     })
}
//Fetch Dasboard AHU data
async function dashboardAHUData(req,callback){

    return await AHUs.find({}).exec(function(err, data) {
     if (err) throw err;
     console.log(data);
     callback(data);
    });
}
//Fetch Dasboard AHU Indivitual data
async function dashboardAHUIndiData(req,callback){

    return await AHUs.find(req).exec(function(err, data) {
        if (err) throw err;
         console.log(data);
        callback(data);
    });
}
//User Add AHU Tempratures Log Message
async function addAHUDeviceTempLog(req,callback) {
    // 
    const deviceAHUtemplogs = new DeviceAHUtemplogs(req);
        // Save user
        deviceAHUtemplogs.save();
        callback('sucess');        
}

//User Update AHU Tempratures Log Remark in Devices (DeviceAHUtemplogs table)
async function updateAHUDeviceTempLog(req,callback) {
    //console.log(req);
    
    var update = req.updateObj;
    var  options = {multi:true};
  
  AllAhuDevicetemps.findByIdAndUpdate(req._id, update, options).exec().then((data) => {
            callback(data);
    })    
}

async function updateAlaramAHUDeviceTempLog(req,callback) {
    //console.log(req);
    
    var update = req.updateObj;
    var  options = {multi:true};
  
  DeviceAHUtemplogs.findByIdAndUpdate(req._id, update, options).exec().then((data) => {
            callback(data);
    })    
}


//Fetch AHU Tempratures log msg data
async function getAHUDeviceTempLog(req,callback){

    DeviceAHUtemplogs.aggregate([
        {$sort:{"_id":-1}},
        {$limit: 1000},
        { $lookup:
           {
             from: 'ahus',
             localField: 'ahudevice_id',
             foreignField: 'ahudevice_id',
             as: 'ahudevicedetails'
           }
         }
        ]).exec(function(err, data) {
        if (err) throw err;
        callback(data);
      
    });
}


//HVAC
//User Add HVAC (HVAC table)
async function addHVAC(req,callback) {
     //console.log("aalldadatata"+req)
    user_exist = [];
    var condition = {device_id: req.device_id};

    await HVAC.findOne(condition).then((data) => {
        user_exist = data;
    });    

    if (user_exist == null) {
    const HVACs = new HVAC(req.updateObj);
    // Save user
    HVACs.save();
    callback('sucess');
    } else{
        var conditions = user_exist._id;
        req.updateObj.device_lastupdated = Date.now();
        var update = req.updateObj ;
        var  options = {multi:true};
        console.log("upob"+update);
        HVAC.findByIdAndUpdate(conditions, update,options).exec().then((data) => {
            callback('updated');
        })
    }
}
//HVAC Details Update 
async function updateHVAC(req,callback) {
    
    console.log(req);
     user_exist = [];
    var condition = {device_id: req.device_id};
    var update = req.updateObj;
    var  options = {multi:true};

    await HVAC.findOne(condition).then((data) => {
        user_exist = data;
    });

    HVAC.findByIdAndUpdate(user_exist._id, update, options).exec().then((data) => {
            callback(data);
     })
}
//Fetch Dasboard HVAC data
async function dashboardHVACData(req,callback){

    return await HVAC.find(req).exec(function(err, data) {
     if (err) throw err;
     console.log(data);
     callback(data);
    });
}
//Fetch Dasboard HVAC Indivitual data
async function dashboardHVACIndiData(req,callback){

    return await HVAC.find(req).exec(function(err, data) {
        if (err) throw err;
         console.log(data);
        callback(data);
    });
}
//User Add HVAC Tempratures Log Message
async function addHVACDeviceTempLog(req,callback) {
    // 
    const DeviceHVACtemplog = new DeviceHVACtemplogs(req);
        // Save user
        DeviceHVACtemplog.save();
        callback('sucess');        
}
//Fetch HVAC Tempratures log msg data
async function getHVACDeviceTempLog(req,callback){

    DeviceHVACtemplogs.aggregate([
        {$match:{ user_id: req.user_id }},
        { $lookup:
           {
             from: 'hvacs',
             localField: 'device_id',
             foreignField: 'device_id',
             as: 'devicedetails'
           }
         }
        ]).exec(function(err, data) {
        if (err) throw err;
        callback(data);
      
    });
}


//DashboardGrid
//User Add DashboardGrid (DashboardGrid table)
async function addDashboardGrid(req,callback) {
    console.log("aalldadatata"+req)
    console.log("Updatedata",req.updateObj)
    user_exist = [];
    var condition = {dashboard_id: req.dashboard_id};
    /*console.log("id"+condition)
    console.log("iddd"+req.dashboard_id)*/
    await DashboardGrids.find(condition).then((data) => {
        user_exist = data;
        console.log("userdatfind"+user_exist)
    });  

    if (user_exist == null||user_exist == "") {
    
    console.log("New userdata")

    const DashboardGrid = new DashboardGrids(req.updateObj);
    // Save user
    DashboardGrid.save();
    callback('sucess');
    } else{
        console.log("Old userdata")
        //Update Process
        //Delete
        var dashboar_id = {dashboard_id: req.dashboard_id};
        await DashboardGrids.deleteOne(dashboar_id);
        //Insert
        const DashboardGrid = new DashboardGrids(req.updateObj);
        // Save user
        DashboardGrid.save();
        callback('Updated');
    }
}

//Fetch Dasboard Grid data
async function getDashboardGridData(req,callback){
    return await DashboardGrids.find(req).exec(function(err, data) {
     if (err) throw err;
     console.log("usersata"+data);
     callback(data);
    });
}
//delete Grid data
async function deleteDashboardGrid(req,callback) {
    console.log(req);
    await DashboardGrids.deleteOne(req);
    callback("sucess") 
}


//Dashboard
//User Add Dashboard (Dashboard table)
async function addDashboard(userParam,callback) {
      const dashboard = new Dashboard(userParam);
      dashboard.save();
      callback('sucess');
}

//Dashboard Details Update
async function updateDashboard(req,callback) {
    
    console.log(req);
    var conditions = req._id;
    var update = req.updateObj;
    var  options = {multi:true};

    Dashboard.findByIdAndUpdate(conditions, update, options).exec().then((data) => {
            callback(data);
     })
}

//Fetch Dasboard  data
async function getDashboard(req,callback){
    return await Dashboard.find(req).exec(function(err, data) {
     if (err) throw err;
     console.log("usersata"+data);
     callback(data);
    });
}
//delete dashboard data
async function deleteDashboard(req,callback) {
    console.log(req);
    await Dashboard.deleteOne(req);
    callback("sucess") 
}


//update Mail Or Notificaion Status (Notifmailsettings table)
async function updateMailOrNotiStatus(req,callback) {
    
    console.log(req);
    var conditions = req._id;
    var update = req.updateObj;
    var  options = {multi:true};

    Notifmailsettings.findByIdAndUpdate(conditions, update, options).exec().then((data) => {
            callback(data);
     })
}

//Fetch Mail Or Notificaion Status
async function getMailOrNotiStatus(req,callback){

    return await Notifmailsettings.find().exec(function(err, data) {
        if (err) throw err;
         console.log(data);
        callback(data);
    });
}

//Get Sequence Value for User ID
async function getNextSequenceValue(sequenceName,callback){
   
    Counter.findByIdAndUpdate({_id: sequenceName }, {$inc:{sequence_value:1}},{useFindAndModify:false}, function(error, counterres){
        if(error)
        console.log(error);
        callback(counterres.sequence_value);
    });
     
 }

 //Get Counter Value
 async function getDeviceNextSequenceValue(sequenceName,callback){
    
    Devicecounter.findByIdAndUpdate({_id: sequenceName }, {$inc:{sequence_value:1}},{useFindAndModify:false}, function(error, counterres){
        if(error)
         console.log(error);
         callback(counterres.sequence_value);
    });
     
}

//Get Counter Value
 async function getAssetsNextSequenceValue(sequenceName,callback){
    
    Assetscounter.findByIdAndUpdate({_id: sequenceName }, {$inc:{sequence_value:1}},{useFindAndModify:false}, function(error, counterres){
        if(error)
         console.log(error);
         callback(counterres.sequence_value);
    });
     
}

 //Get Counter Value
 async function getBillNextSequenceValue(sequenceName,callback){
    
    BillCounter.findByIdAndUpdate({_id: sequenceName }, {$inc:{sequence_value:1}},{useFindAndModify:false}, function(error, counterres){
        if(error)
         console.log(error);
         callback(counterres.sequence_value);
    });
     
}



//Get customer Counter Value
 async function getcustomerNextSequenceValue(sequenceName,callback){
    
    CustomerCounter.findByIdAndUpdate({_id: sequenceName }, {$inc:{sequence_value:1}},{useFindAndModify:false}, function(error, counterres){
        if(error)
         console.log(error);
         callback(counterres.sequence_value);
    }); 
}

//reprots
//Report For Log Message
async function dateWiseLogMsgReport(req,callback) {

    console.log(req.start_date);
    console.log(req.end_date);
    //2019-08-16  
    //report_type 1-devicelog,2-ahudevicelog,3-Partical Sensors report
    if(req.report_type == "1" || req.report_type == "3"){
      
        qry = {device_id:req.device_id,created_at: { $gte: new Date(req.start_date +"T00:00:00.000Z"),$lte: new Date(req.end_date + "T23:59:59.999Z")}}
        console.log(qry);
        
          AllDevicetemps.aggregate([
            {$match:qry},
            { $lookup:
               {
                 from: 'devicetemps',
                 localField: 'device_id',
                 foreignField: 'device_id',
                 as: 'devicedetails'
               }
             }
            ]).exec(function(err, data) {
            if (err) throw err;
            callback(data);
        });
    } else if(req.report_type == 2){

       qry = {ahudevice_id:req.ahudevice_id,created_at: { $gte: new Date(req.start_date +"T00:00:00.000Z"),$lte: new Date(req.end_date + "T23:59:59.999Z")}}
        console.log(qry);
        
          AllAhuDevicetemps.aggregate([
            {$match:qry},
            { $lookup:
               {
                 from: 'ahus',
                 localField: 'ahudevice_id',
                 foreignField: 'ahudevice_id',
                 as: 'devicedetails'
               }
             }
            ]).exec(function(err, data) {
            if (err) throw err;
            callback(data);
        });
    }
}

//User Datewise LogInfo
async function dateWiseLogInfo(req,callback) {

    console.log("req",req)
    console.log(req.date);
//    qry = {created_at: { $gte: new Date(req.start_date +"T00:00:00.000Z"),$lte: new Date(req.end_date + "T23:59:59.999Z")}}
//         console.log(qry);
    return await UserLoginTime.find(req).exec(function(err, data) {
        if (err) throw err;
        console.log("data",data)
        callback(data);
    });
}

//Report For Log Message
async function indLogMsgReport(req,callback) {

    //2019-08-16  
    //report_type 1-devicelog,2-ahudevicelog
    if(req.report_type == 1){
      
        qry = {device_id:req.device_id}
        console.log(qry);
        
          AllDevicetemps.aggregate([
            {$match:qry},
            { $lookup:
               {
                 from: 'devicetemps',
                 localField: 'device_id',
                 foreignField: 'device_id',
                 as: 'devicedetails'
               }
            },
            {$limit: 10}
            ]).exec(function(err, data) {
            if (err) throw err;
            callback(data);
        });
    } else if(req.report_type == 2){

       qry = {ahudevice_id:req.ahudevice_id}
        console.log(qry);
        
          AllAhuDevicetemps.aggregate([
            {$match:qry},
            { $lookup:
               {
                 from: 'ahus',
                 localField: 'ahudevice_id',
                 foreignField: 'ahudevice_id',
                 as: 'devicedetails'
               }
            },
            {$limit: 10}
            ]).exec(function(err, data) {
            if (err) throw err;
            callback(data);
        });
    }
}

//Export EHR Report
async function  exportEHR(req,callback){

    patient_det = [];
    providers = [];
    allergies = [];
    immunization = [];
    medication = [];
    planofcare = [];
    encounters = [];
    problemlist = [];
    procedure = [];

    const condition = { "_id": req._id };
    const condition1 =  { "patient_id": req._id};

    await User.find(condition).select('-hash').then((data) => {
        patient_det = data;
    });

    var format_patient = JSON.stringify(patient_det);
   

    await ProviderEHRs.find(condition1).select('-_id -patient_id').then((data) => {
        providers = data;
    });

    var format_providers = JSON.stringify(providers);

    await AllergieEHRs.find(condition1).select('-_id -patient_id').then((data) => {
        allergies = data;
    });

    var format_allergies = JSON.stringify(allergies);

    await ImmunizationEHRs.find(condition1).select('-_id -patient_id').then((data) => {
        immunization = data;
    });

    var format_immuniztion = JSON.stringify(immunization);

    await MedicationEHRs.find(condition1).select('-_id -patient_id').then((data) => {
        medication = data;
    });

    var format_medication = JSON.stringify(medication);

    await PlanofCareEHRs.find(condition1).select('-_id -patient_id').then((data) => {
        planofcare = data;
    });

    var format_planofcare = JSON.stringify(planofcare);

    await EncounterEHRs.find(condition1).select('-_id -patient_id').then((data) => {
        encounters = data;
    });

    var format_encounters = JSON.stringify(encounters);

    await ProblemListEHRs.find(condition1).select('-_id -patient_id').then((data) => {
        problemlist = data;
    });

    var format_problemlist = JSON.stringify(problemlist);

    await ProcedureEHRs.find(condition1).select('-_id -patient_id').then((data) => {
        procedure = data;
    });

    var format_procedure = JSON.stringify(procedure);


    var obj = {title: "Patient EHR Report", "patientdetails":format_patient, "providers": format_providers,
              "allergies":format_allergies, "immunization":format_immuniztion, "medication":format_medication,
              "planofcare":format_planofcare, "encounters":format_encounters, "problemlist":format_problemlist,
              "procedure":format_procedure
              };
    
    var filename=moment().unix();
    var filePath = "./patientEHR/patientEHR_"+filename+".xml";

    var builder = new xml2js.Builder();
    var xml = builder.buildObject(obj);  

    fs.writeFile(filePath, xml, function (err){
    if (err){
        throw err;
    } else{
        console.log('It\'s saved!');
        CommonS3Function(filePath,"",filename,'patientEHR','.xml');
        callback("patientEHR_"+filename+".xml");
    }
    }); 
    
}


//Export Medical Record
async function  exportMedicalRecords(req,callback){

    medical_record_questions = [];
    medical_record_answers = [];
    patient_det = [];
    
    const condition1 =  { "patient_id": req._id};
    const condition = { "_id": req._id };

    await User.find(condition).select('-hash').then((data) => {
        patient_det = data;
    });

    var format_patient = JSON.stringify(patient_det);

    await MedicalQuestion.find().select('-_id').then((data) => {
        medical_record_questions = data;
    });

    var format_questions = JSON.stringify(medical_record_questions);
   

    await PatientMedicalReports.find(condition1).select('-_id -patient_id').then((data) => {
        medical_record_answers = data;
    });

    var format_answers = JSON.stringify(medical_record_answers);

   
    var obj = {title: "Patient Medical Record Report", "patientdetails":format_patient, "medicalrecordquestions": format_questions,
              "medicalrecordanswers":format_answers };
    
    var filename=moment().unix();
    var filePath = "./patientMedicalRecords/patientMedRecords_"+filename+".xml";

    var builder = new xml2js.Builder();
    var xml = builder.buildObject(obj);  

    fs.writeFile(filePath, xml, function (err){
    if (err){
        throw err;
    } else{
        console.log('It\'s saved!');
        CommonS3Function(filePath,"",filename,'patientMedicalRecords','.xml');
        callback("patientMedicalRecords_"+filename+".xml");
    }
    }); 
    
}

//Get Medical Record Questions
async function getMedicalrecordQuestions(req,callback) {

    return await MedicalQuestion.find().exec(function(err, data) {
        if (err) throw err;
        console.log(data);
        callback(data);
    });
   
}

//Fetch All Sensor Data 
async function getAllSensor(callback){

    console.log("usersata");

    return await Devicetemps.find().exec(function(err, data) {
     if (err) throw err;
     ///console.log("usersata"+data);
     callback(data);
    });

    /*AllDevicetemps.aggregate([
        {$match:{ }},
        { $lookup:
           {
             from: 'devicetemps',
             localField: 'device_id',
             foreignField: 'device_id',
             as: 'sensordetails'
           }
         }
        ]).exec(function(err, data) {
        if (err) throw err;
        callback(data);
    }); */
}
//Fetch Ind Sensor Data 
async function getIndSensor(req,callback){
    //2019-08-16
    qry = {device_id:req.device_id,created_at: { $gte: new Date(req.date +"T00:00:00.000Z"),$lte: new Date(req.date + "T23:59:59.999Z")}}
    
    return await AllDevicetemps.find(qry).exec(function(err, data) {
     if (err) throw err;
     console.log("usersata"+data);
     callback(data);
    });
    /*AllDevicetemps.aggregate([
        {$match:qry},
        { $lookup:
           {
             from: 'devicetemps',
             localField: 'device_id',
             foreignField: 'device_id',
             as: 'sensordetails'
           }
         }
        ]).exec(function(err, data) {
        if (err) throw err;
        callback(data);
    }); */
}
//Update Sensor Details 
async function updateSensorDetails(req,callback) {
    
    console.log(req);
    var conditions = qry = {device_id:req.device_id,_id:req.id};
    var update = req.updateObj;
    var  options = {multi:true};

    AllDevicetemps.findByIdAndUpdate(conditions, update, options).exec().then((data) => {
     })

    return await AllDevicetemps.find(qry).exec(function(err, data) {
     if (err) throw err;
     callback(data);
    });
}


// Import XML file for EHR
async function importXmlEHR(req,res) {

    console.log(req.files[0].path);
                let xml_string = fs.readFileSync(req.files[0].path, "utf8");

                parser.parseString(xml_string, function(error, result) {

                    if(error === null) {
                        var providersEHR = JSON.parse(result.root.providers[0]);
                       

                        for(var i=0; i < providersEHR.length; i++){

                            providersEHR[i]["patient_id"] = req.body.patient_id;
                            console.log(providersEHR[i]);
                            const ProviderEHR = new ProviderEHRs(providersEHR[i]);
    
                            ProviderEHR.save().then((data) => {
                                //callback(data);
                            })

                        }

                        var allergiesEHR = JSON.parse(result.root.allergies[0]);

                        for(var i=0; i < allergiesEHR.length; i++){

                            allergiesEHR[i]["patient_id"] = req.body.patient_id;
                            allergiesEHR.patient_id = req.patient_id;
                            const Storeallergies = new AllergieEHRs(allergiesEHR[i]);
    
                            Storeallergies.save().then((data) => {
                                //callback(data);
                            })

                        }

                        var immunizationEHR = JSON.parse(result.root.immunization[0]);

                        for(var i=0; i < immunizationEHR.length; i++){

                            immunizationEHR[i]["patient_id"] = req.body.patient_id;
                            immunizationEHR.patient_id = req.patient_id;
                            const Storeimmunization = new ImmunizationEHRs(immunizationEHR[i]);
    
                            Storeimmunization.save().then((data) => {
                                //callback(data);
                            })

                        }


                        var medicationEHR = JSON.parse(result.root.medication[0]);

                        for(var i=0; i < medicationEHR.length; i++){

                            medicationEHR[i]["patient_id"] = req.body.patient_id;
                            medicationEHR.patient_id = req.patient_id;
                            const Storemedication = new MedicationEHRs(medicationEHR[i]);
    
                            Storemedication.save().then((data) => {
                                //callback(data);
                            })

                        }


                        var planofcareEHR = JSON.parse(result.root.planofcare[0]);

                        for(var i=0; i < planofcareEHR.length; i++){

                            planofcareEHR[i]["patient_id"] = req.body.patient_id;
                            planofcareEHR.patient_id = req.patient_id;
                            const Storeplanofcare = new PlanofCareEHRs(planofcareEHR[i]);
    
                            Storeplanofcare.save().then((data) => {
                                //callback(data);
                            })

                        }

                        var encountersEHR = JSON.parse(result.root.encounters[0]);

                        for(var i=0; i < encountersEHR.length; i++){

                            encountersEHR[i]["patient_id"] = req.body.patient_id;
                            encountersEHR.patient_id = req.patient_id;
                            const Storeencounters = new EncounterEHRs(encountersEHR[i]);
    
                            Storeencounters.save().then((data) => {
                                //callback(data);
                            })

                        }

                        var problemlistEHR = JSON.parse(result.root.problemlist[0]);

                        for(var i=0; i < problemlistEHR.length; i++){

                            problemlistEHR[i]["patient_id"] = req.body.patient_id;
                            problemlistEHR.patient_id = req.patient_id;
                            const Storeproblemlist = new ProblemListEHRs(problemlistEHR[i]);
    
                            Storeproblemlist.save().then((data) => {
                                //callback(data);
                            })

                        }

                        var procedureEHR = JSON.parse(result.root.procedure[0]);

                        for(var i=0; i < procedureEHR.length; i++){

                            procedureEHR[i]["patient_id"] = req.body.patient_id;
                            procedureEHR.patient_id = req.patient_id;
                            const Storeprocedure = new ProcedureEHRs(procedureEHR[i]);
    
                            Storeprocedure.save().then((data) => {
                                //callback(data);
                            })

                        }
                    }
                    else {
                        console.log(error);
                    }
                });

                           //Delete File In Local
                           fs.unlink(req.files[0].path, (err) => {
                              if (err) {
                                console.error(err)
                                return
                              }

                              //file removed
                            })
                           // if(j == resjson.length){
                           //        res.json({error_code:0,err_desc:null, data: "Users are already found."});
                           //    }else if(i == resjson.length - 1){
                           //        res.json({error_code:0,err_desc:null, data: result});
                           //    }
                          //callback("File Imported Successfully");
                         // res.json({error_code:0,err_desc:null, data: "File Uploaded Succesfully"});
                           return 'success';
                      // }
                      
                // });
        
}

// Import XML file for Medical Records
async function importXmlMedical(req,res) {

                let xml_string = fs.readFileSync(req.files[0].path, "utf8");
                const condition = { 'patient_id': req.body.patient_id}
                medical_record_answers = [];

                await PatientMedicalReports.find(condition).then((data) => {
                    medical_record_answers = data;

                });

                if(medical_record_answers.length > 0){

                    parser.parseString(xml_string, function(error, result) {

                    if(error === null) {
                        var medicalAnswersVal = JSON.parse(result.root.medicalrecordanswers[0]);
                    

                            medicalAnswersVal[0]["patient_id"] = req.body.patient_id;

                            const MedicalReport = new PatientMedicalReports(medicalAnswersVal[0]);
    
                            MedicalReport.save().then((data) => {
                                //callback(data);
                            })

                    }
                    else {
                        console.log(error);
                    }
                });
                } else{
                    var conditions = { 'patient_id': req.body.patient_id};
                    var update = JSON.parse(result.root.medicalrecordanswers[0]);
                    var  options = { multi: true };

                    PatientMedicalReports.findByIdAndUpdate(conditions, update, options).exec().then((data) => {
                            //callback(data);
                    })

                }

                

                           //Delete File In Local
                           fs.unlink(req.files[0].path, (err) => {
                              if (err) {
                                console.error(err)
                                return
                              }

                              //file removed
                            })
                           // if(j == resjson.length){
                           //        res.json({error_code:0,err_desc:null, data: "Users are already found."});
                           //    }else if(i == resjson.length - 1){
                           //        res.json({error_code:0,err_desc:null, data: result});
                           //    }
                          //callback("File Imported Successfully");
                         // res.json({error_code:0,err_desc:null, data: "File Uploaded Succesfully"});
                           return 'success';
                      // }
                      
                // });
        
}

