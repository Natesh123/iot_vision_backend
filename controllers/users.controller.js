const express = require('express');
const router = express.Router();
const bcrypt = require('bcryptjs');
const userService = require('./user.service');

// routes
router.post('/authenticate', authenticate);
router.post('/register', register);
router.get('/verify', verify);
router.post('/changePassword', changePassword);
router.post('/updateEmailSettings', updateEmailSettings);
router.post('/addNotificationEmails', addNotificationEmails);
router.post('/getNotificationEmails', getNotificationEmails);
router.post('/deleteNotificationEmails', deleteNotificationEmails);
router.get('/alllog_information', logInfo);
router.post('/dateWiseLogInfo', dateWiseLogInfo);



//customer
router.post('/addCustomer', addCustomer);
router.post('/getCustomer', getCustomer);
router.post('/updateCustomer', updateCustomer);
router.post('/deleteCustomer', deleteCustomer);

//Assets
router.post('/addAssets', addAssets);
router.post('/getAssets', getAssets);
router.post('/updateAssets', updateAssets);
router.post('/deleteAssets', deleteAssets);

//Devices
router.post('/addDevices', addDevices);
router.post('/getDevices', getDevices);
router.post('/updateDevices', updateDevices);
router.post('/deleteDevices', deleteDevices);

//Assign Customers,assets,devices
router.post('/userAssign', userAssign);

//Audit Logs
router.post('/addAuditLog', addAuditLog);
router.post('/getAuditLog', getAuditLog);

//User Add Tempratures in Devices
router.post('/addDeviceTemp', addDeviceTemp);
router.post('/DemoInsert', DemoInsert);
router.post('/updateDeviceConf', updateDeviceConf);
router.post('/dashboardData', dashboardData);
router.post('/dashboardIndiData', dashboardIndiData);
router.post('/addDeviceTempLog', addDeviceTempLog);
router.post('/updateDeviceTempLog', updateDeviceTempLog);
router.post('/updateAlaramDeviceTempLog', updateAlaramDeviceTempLog);
router.post('/getDeviceTempLog', getDeviceTempLog);

//QCA UPDATE CALL
router.get('/updateQCATemp', updateQCATemp);
router.get('/addDeviceTempGet', addDeviceTempGet);
router.get('/demoQCAInsert', demoQCAInsert);

//AHU
router.post('/addAHU', addAHU);
router.post('/updateAHU', updateAHU);
router.post('/dashboardAHUData', dashboardAHUData);
router.post('/dashboardAHUIndiData', dashboardAHUIndiData);
router.post('/addAHUDeviceTempLog', addAHUDeviceTempLog);
router.post('/updateAHUDeviceTempLog', updateAHUDeviceTempLog);
router.post('/getAHUDeviceTempLog', getAHUDeviceTempLog);

//User Add HVAC
router.post('/addHVAC', addHVAC);
router.post('/updateHVAC', updateHVAC);
router.post('/dashboardHVACData', dashboardHVACData);
router.post('/dashboardHVACIndiData', dashboardHVACIndiData);
router.post('/addHVACDeviceTempLog', addHVACDeviceTempLog);
router.post('/getHVACDeviceTempLog', getHVACDeviceTempLog);

//User Add DashboardGrid
router.post('/addDashboardGrid', addDashboardGrid);
router.post('/getDashboardGridData', getDashboardGridData);
router.post('/deleteDashboardGrid', deleteDashboardGrid);

//User Add Dashboard
router.post('/addDashboard', addDashboard);
router.post('/getDashboard', getDashboard);
router.post('/updateDashboard', updateDashboard);
router.post('/deleteDashboard', deleteDashboard);

//Setting
router.post('/updateMailOrNotiStatus', updateMailOrNotiStatus);
router.post('/getMailOrNotiStatus', getMailOrNotiStatus);

//Report
router.post('/dateWiseLogMsgReport', dateWiseLogMsgReport);
router.post('/indLogMsgReport', indLogMsgReport);


router.post('/getMedicalrecordQuestions', getMedicalrecordQuestions);
//Export EHR
router.post('/exportEHR', exportEHR);
router.post('/exportMedicalRecords', exportMedicalRecords);

//Sensor Details Fetch update 
router.get('/getAllSensor', getAllSensor);
router.post('/getIndSensor', getIndSensor);
router.post('/updateSensorDetails', updateSensorDetails);

router.post('/generatePassword',generatePassword);

module.exports = router;

function generatePassword(req,res){
  let hash = bcrypt.hashSync(req.body.password, 10);
  res.json({"status":"success","password":hash});
}
function authenticate(req, res, next) {
    console.log("authenticate called");
    userService.authenticate(req.body)
        .then(user => user ? res.json(user) : res.json({ message: 'Username or password is incorrect' }))
        .catch(err => next(err));
}

//User Registeration
function register(req, res, next) {

  userService.create(req.body,function(data){
    console.log("Details DAAAAAAAAAAAAAAAAAAAAAAAAAAAA"+data)
    res.json({"status":"success","records":data})
  })
}

//User LogInfo
//LogInfo
function logInfo(req,res, next) {

  userService.logInfo(function(data){
    console.log("Details DAAAAAAAAAAAAAAAAAAAAAAAAAAAA"+data)
    res.json({"status":"success","records":data})
  })
}

//Date wise LogInfo
function dateWiseLogInfo(req, res, next) {
  console.log("dateWiseLogInfo");
  userService.dateWiseLogInfo(req.body,function(data){
    console.log("Details DAAAAAAAAAAAAAAAAAAAAAAAAAAAA"+data)
    res.json({"status":"success","records":data})
  })
}

//Update Password
// function changePassword(req, res, next) {

//   userService.changePassword(req.body,function(data){
//     console.log("Details DAAAAAAAAAAAAAAAAAAAAAAAAAAAA"+data)
//     if(data=='success'){
//         res.json({"status":"success","message":"Password Changed"})
//       }else{
//         res.json({"status":"failure"})
//       }
//   })
// }

function changePassword (req, res) {
  userService.changePassword(req.body,function(data){
    res.status(200).json(data)
  })
}


//Update Email Settings
function updateEmailSettings(req, res, next) {

  userService.updateEmailSettings(req.body,function(data){
    console.log("Details DAAAAAAAAAAAAAAAAAAAAAAAAAAAA"+data)
    if(data=='success'){
        res.json({"status":"success","message":"Password Changed"})
      }else{
        res.json({"status":"failure"})
      }
  })
}

//Add Notification Emails
function addNotificationEmails(req, res, next) {

  userService.addNotificationEmails(req.body,function(data){
    console.log("Details DAAAAAAAAAAAAAAAAAAAAAAAAAAAA"+data)
    if(data=='success'){
        res.json({"status":"success","message":"Password Changed"})
      }else{
        res.json({"status":"failure"})
      }
  })
}

//Get Notification Emails
function getNotificationEmails(req, res, next) {

  userService.getNotificationEmails(req.body,function(data){
    console.log("Details DAAAAAAAAAAAAAAAAAAAAAAAAAAAA"+data)
     res.json({"status":"success","records":data})
  })
}

//Delete Notification Emails
function deleteNotificationEmails(req, res, next) {

  userService.deleteNotificationEmails(req.body,function(data){
    console.log("Details DAAAAAAAAAAAAAAAAAAAAAAAAAAAA"+data)
     if(data=='success'){
        res.json({"status":"success","message":"Email Deleted"})
      }else{
        res.json({"status":"failure"})
      }
  })
}



function verify(req, res, next) {
    console.log("verifycalled 1233333333")
    console.log(req.params.token)
    userService.verify(req.params.token)
        .then(() => res.json({}))
        .catch(err => next(err));
}

//Add customer
function addCustomer(req, res, next) {

  userService.addCustomer(req.body,function(data){
    console.log("Details DAAAAAAAAAAAAAAAAAAAAAAAAAAAA"+data)
    res.json({"status":"success","records":data})
  })
}

//Get Customer List
function getCustomer(req, res, next){
  console.log(req);
  userService.getCustomer(req.body,function(data){
    res.json({"status" : "success", "records": data})
  })
}

//Customer Details Update 
function updateCustomer(req, res, next) {
  console.log("updateCustomer");
  
  userService.updateCustomer(req.body,function(data){
    console.log("Details DAAAAAAAAAAAAAAAAAAAAAAAAAAAA"+data)
    res.json({"status":"success","records":data,"message":"Customer Details Has Been Updated"})
  })
}

//delete Customer
function deleteCustomer(req, res, next) {
    userService.deleteCustomer(req.body,function(data){
      console.log("DAAAAAAAAAAAAAAAAAAAAAAAAAAAA"+data)
        res.json({"status":"success","message":"Customer Data Deleted"})
      
    })
}

//Assets
//Add Assets
function addAssets(req, res, next) {

  console.log("reqdata"+req.body)
  userService.addAssets(req.body,function(data){
    console.log("Details DAAAAAAAAAAAAAAAAAAAAAAAAAAAA"+data)
    res.json({"status":"success","records":data})
  })
}

//Get Assets List
function getAssets(req, res, next){
  console.log(req);
  userService.getAssets(req.body,function(data){
    res.json({"status" : "success", "records": data})
  })
}

//Assets Details Update 
function updateAssets(req, res, next) {
  console.log("updateAssets");
  
  userService.updateAssets(req.body,function(data){
    console.log("Details DAAAAAAAAAAAAAAAAAAAAAAAAAAAA"+data)
    res.json({"status":"success","records":data,"message":"Asset Details Has Been Updated"})
  })
}

//delete Assets
function deleteAssets(req, res, next) {
    userService.deleteAssets(req.body,function(data){
      console.log("DAAAAAAAAAAAAAAAAAAAAAAAAAAAA"+data)
        res.json({"status":"success","message":"Asset Data Deleted"})
      
    })
}

//Devices
//Add Devices
function addDevices(req, res, next) {

  console.log("reqdata"+req.body)
  userService.addDevices(req.body,function(data){
    console.log("Details DAAAAAAAAAAAAAAAAAAAAAAAAAAAA"+data)
    res.json({"status":"success","records":data})
  })
}

//Get Device List
function getDevices(req, res, next){
  console.log(req);
  userService.getDevices(req.body,function(data){
    res.json({"status" : "success", "records": data})
  })
}

//Device Details Update 
function updateDevices(req, res, next) {
  console.log("updateDevices");
  
  userService.updateDevices(req.body,function(data){
    console.log("Details DAAAAAAAAAAAAAAAAAAAAAAAAAAAA"+data)
    res.json({"status":"success","records":data,"message":"Device Details Has Been Updated"})
  })
}

//delete Device
function deleteDevices(req, res, next) {
    userService.deleteDevices(req.body,function(data){
      console.log("DAAAAAAAAAAAAAAAAAAAAAAAAAAAA"+data)
        res.json({"status":"success","message":"Device Data Deleted"})
      
    })
}

//Group Of Assign Call 
function userAssign(req, res, next) {

  console.log("reqdata"+req.body)
  userService.userAssign(req.body,function(data){
    console.log("Details DAAAAAAAAAAAAAAAAAAAAAAAAAAAA"+data)
    res.json({"status":"success","records":data})
  })
}


//User Add Tempratures in Devices
function addDeviceTemp(req, res, next) {

  console.log("reqdata"+req.body)
  userService.addDeviceTemp(req.body,function(data){
    console.log("Details DAAAAAAAAAAAAAAAAAAAAAAAAAAAA"+data)
    res.json({"status":"success","records":data})
  })
}


//User Add Tempratures in Devices
function DemoInsert(req, res, next) {

  console.log("reqdata"+req.body)
  userService.DemoInsert(req.body,function(data){
    console.log("Details DAAAAAAAAAAAAAAAAAAAAAAAAAAAA"+data)
    res.json({"status":"success","records":data})
  })
}


/*//Get DeviceTemp List
function getDeviceTemp(req, res, next){
  console.log(req);
  userService.getDeviceTemp(req.body,function(data){
    res.json({"status" : "success", "records": data})
  })
}*/

//DeviceTemp Details Update 
function updateDeviceConf(req, res, next) {
  console.log("updateDeviceConf");
  
  userService.updateDeviceConf(req.body,function(data){
    console.log("Details DAAAAAAAAAAAAAAAAAAAAAAAAAAAA"+data)
    res.json({"status":"success","records":data,"message":"Device Temp Details Has Been Updated"})
  })
}

//Fetch Dasboard data in asset based
function dashboardData(req, res, next){

  userService.dashboardData(req.body,function(data){
    res.json({"status":"success","records":data})
  })
}

//User Add Tempratures Log in Devices
function addDeviceTempLog(req, res, next) {

  console.log("reqdata"+req.body)
  userService.addDeviceTempLog(req.body,function(data){
    console.log("Details DAAAAAAAAAAAAAAAAAAAAAAAAAAAA"+data)
    res.json({"status":"success","records":data})
  })
}

//Add Audit Logs
function addAuditLog(req, res, next) {

  console.log("reqdata"+req.body)
  userService.addAuditLog(req.body,function(data){
    console.log("Details DAAAAAAAAAAAAAAAAAAAAAAAAAAAA"+data)
    res.json({"status":"success","records":data})
  })
}

//Get Audit Logs
function getAuditLog(req, res, next) {

  console.log("reqdata"+req.body)
  userService.getAuditLog(req.body,function(data){
    console.log("Details DAAAAAAAAAAAAAAAAAAAAAAAAAAAA"+data)
    res.json({"status":"success","records":data})
  })
}

//AllDeviceTemp Log Remark Update 
function updateDeviceTempLog(req, res, next) {
  console.log("updateDeviceTempLog");
  
  userService.updateDeviceTempLog(req.body,function(data){
    //console.log("Details DAAAAAAAAAAAAAAAAAAAAAAAAAAAA"+data)
    res.json({"status":"success","records":data,"message":"Device Temp Log Remark Has Been Updated"})
  })
}

//DeviceTemp Log Remark Update 
function updateAlaramDeviceTempLog(req, res, next) {
  console.log("updateDeviceTempLog");
  
  userService.updateAlaramDeviceTempLog(req.body,function(data){
    //console.log("Details DAAAAAAAAAAAAAAAAAAAAAAAAAAAA"+data)
    res.json({"status":"success","records":data,"message":"Device Temp Log Remark Has Been Updated"})
  })
}



//
function updateQCATemp(req, res, next) {
    console.log("updateQCATemp 1233333333")

    console.log(req.query);

    userService.updateQCATemp(req)
        .then(() => res.json({"status":"success","message":"Successfully Updated"}))
        .catch(err => next(err));
}

//
function addDeviceTempGet(req, res, next) {
    console.log(req.query);

  userService.addDeviceTempGet(req,function(data){
    res.json({"status":"success","message":"Successfully Updated"})
  })
    // userService.addDeviceTempGet(req)
    //     .then(() => res.json({"status":"success","message":"Successfully Updated"}))
    //     .catch(err => next(err));
}




function demoQCAInsert(req, res, next) {
    console.log("updateQCATemp 1233333333")

    console.log(req.query);

    userService.demoQCAInsert(req)
        .then(() => res.json({"status":"success","message":"Successfully Updated"}))
        .catch(err => next(err));
}


//Fetch Dasboard Indivitual data
function dashboardIndiData(req, res, next){

  userService.dashboardIndiData(req.body,function(data){
    res.json({"status":"success","records":data})
  })
}

//Fetch Tempratures log msg data
function getDeviceTempLog(req, res, next){

  userService.getDeviceTempLog(req.body,function(data){
    res.json({"status":"success","records":data})
  })
}


//AHU
//User Add AHU (AHU table)
function addAHU(req, res, next) {

  console.log("reqdata"+req.body)
  userService.addAHU(req.body,function(data){
    console.log("Details DAAAAAAAAAAAAAAAAAAAAAAAAAAAA"+data)
    res.json({"status":"success","records":data})
  })
}
//AHU Details Update 
function updateAHU(req, res, next) {
  console.log("updateAHU");
  
  userService.updateAHU(req.body,function(data){
    console.log("Details DAAAAAAAAAAAAAAAAAAAAAAAAAAAA"+data)
    res.json({"status":"success","records":data,"message":"AHU Temp Details Has Been Updated"})
  })
}
//Fetch Dasboard AHU data
function dashboardAHUData(req, res, next){

  userService.dashboardAHUData(req.body,function(data){
    res.json({"status":"success","records":data})
  })
}
//Fetch Dasboard AHU Indivitual data
function dashboardAHUIndiData(req, res, next){

  userService.dashboardAHUIndiData(req.body,function(data){
    res.json({"status":"success","records":data})
  })
}
//User Add AHU Tempratures Log Message
function addAHUDeviceTempLog(req, res, next) {

  console.log("reqdata"+req.body)
  userService.addAHUDeviceTempLog(req.body,function(data){
    console.log("Details DAAAAAAAAAAAAAAAAAAAAAAAAAAAA"+data)
    res.json({"status":"success","records":data})
  })
}
//AHU DeviceTemp Log Remark Update 
function updateAHUDeviceTempLog(req, res, next) {
  console.log("updateAHUDeviceTempLog");
  
  userService.updateAHUDeviceTempLog(req.body,function(data){
    //console.log("Details DAAAAAAAAAAAAAAAAAAAAAAAAAAAA"+data)
    res.json({"status":"success","records":data,"message":"AHU Device Temp Log Remark Has Been Updated"})
  })
}

//DeviceTemp Log Remark Update 
function updateAlaramAHUDeviceTempLog(req, res, next) {
  console.log("updateDeviceTempLog");
  
  userService.updateAlaramAHUDeviceTempLog(req.body,function(data){
    //console.log("Details DAAAAAAAAAAAAAAAAAAAAAAAAAAAA"+data)
    res.json({"status":"success","records":data,"message":"Device Temp Log Remark Has Been Updated"})
  })
}

//Fetch AHU Tempratures log msg data
function getAHUDeviceTempLog(req, res, next){

  userService.getAHUDeviceTempLog(req.body,function(data){
    res.json({"status":"success","records":data})
  })
}


//addHVAC
//User Add addHVAC (HVACs table)
function addHVAC(req, res, next) {

  console.log("reqdata"+req.body)
  userService.addHVAC(req.body,function(data){
    console.log("Details DAAAAAAAAAAAAAAAAAAAAAAAAAAAA"+data)
    res.json({"status":"success","records":data})
  })
}
//HVAC Details Update 
function updateHVAC(req, res, next) {
  console.log("updateHVAC");
  
  userService.updateHVAC(req.body,function(data){
    console.log("Details DAAAAAAAAAAAAAAAAAAAAAAAAAAAA"+data)
    res.json({"status":"success","records":data,"message":"HVAC Temp Details Has Been Updated"})
  })
}
//Fetch Dasboard HVAC data
function dashboardHVACData(req, res, next){

  userService.dashboardHVACData(req.body,function(data){
    res.json({"status":"success","records":data})
  })
}
//Fetch Dasboard HVAC Indivitual data
function dashboardHVACIndiData(req, res, next){

  userService.dashboardHVACIndiData(req.body,function(data){
    res.json({"status":"success","records":data})
  })
}
//User Add HVAC Tempratures Log Message
function addHVACDeviceTempLog(req, res, next) {

  console.log("reqdata"+req.body)
  userService.addHVACDeviceTempLog(req.body,function(data){
    console.log("Details DAAAAAAAAAAAAAAAAAAAAAAAAAAAA"+data)
    res.json({"status":"success","records":data})
  })
}
//Fetch HVAC Tempratures log msg data
function getHVACDeviceTempLog(req, res, next){

  userService.getHVACDeviceTempLog(req.body,function(data){
    res.json({"status":"success","records":data})
  })
}

//addDashboardGrid
//User Add addDashboardGrid (addDashboardGrid table)
function addDashboardGrid(req, res, next) {
  
  console.log("reqdata"+req.body)
  userService.addDashboardGrid(req.body,function(data){
    //console.log("Details DAAAAAAAAAAAAAAAAAAAAAAAAAAAA"+data);
    res.json({"status":"success","records":data})
  })
}

//Fetch Dasboard Dasboard Grid
function getDashboardGridData(req, res, next){

  userService.getDashboardGridData(req.body,function(data){
    res.json({"status":"success","records":data})
  })
}

//delete Dashboard Grid
function deleteDashboardGrid(req, res, next) {
    userService.deleteDashboardGrid(req.body,function(data){
      console.log("DAAAAAAAAAAAAAAAAAAAAAAAAAAAA"+data)
        res.json({"status":"success","message":"Grid Data Deleted"})
      
    })
}

//addDashboard
//User Add addDashboard (typeofdashboards table)
function addDashboard(req, res, next) {
  
  console.log("reqdata"+req.body)
  userService.addDashboard(req.body,function(data){
    console.log("Details DAAAAAAAAAAAAAAAAAAAAAAAAAAAA"+data);
    res.json({"status":"success","records":data})
  })
}

//Fetch Dasboard 
function getDashboard(req, res, next){

  userService.getDashboard(req.body,function(data){
    res.json({"status":"success","records":data})
  })
}

//Dasboard Update 
function updateDashboard(req, res, next) {
  console.log("updateDashboard");
  
  userService.updateDashboard(req.body,function(data){
    console.log("Details DAAAAAAAAAAAAAAAAAAAAAAAAAAAA"+data)
    res.json({"status":"success","records":data,"message":"Dashboard Details Has Been Updated"})
  })
}

//delete Dashboard
function deleteDashboard(req, res, next) {
    userService.deleteDashboard(req.body,function(data){
      console.log("DAAAAAAAAAAAAAAAAAAAAAAAAAAAA"+data)
        res.json({"status":"success","message":"Dashboard Deleted"})
      
    })
}

//update Mail Or Notificaion Status
function updateMailOrNotiStatus(req, res, next) {
  console.log("updateMailOrNotiStatus");
  userService.updateMailOrNotiStatus(req.body,function(data){
    console.log("Details DAAAAAAAAAAAAAAAAAAAAAAAAAAAA"+data)
    res.json({"status":"success","records":data,"message":"Updated"})
  })
}

//Fetch Mail Or Notificaion Status
function getMailOrNotiStatus(req, res, next){

  userService.getMailOrNotiStatus(req.body,function(data){
    res.json({"status":"success","records":data})
  })
}


//reprots
//Report For Log Message
function dateWiseLogMsgReport(req, res, next) {
    console.log("dateWiseLogMsgReport");
    userService.dateWiseLogMsgReport(req.body,function(data){
      console.log("Details DA"+data)
      res.json({"status":"success","records":data})
    })
}

//Report For Log Message
function indLogMsgReport(req, res, next) {
    console.log("indLogMsgReport");
    userService.indLogMsgReport(req.body,function(data){
      console.log("Details DAAAAAAAAAAAAAAAAAAAAAAAAAAAA"+data)
      res.json({"status":"success","records":data})
    })
}


//Export EHR in Patient side
function exportEHR(req,res,next){

  userService.exportEHR(req.body,function(data){
    // var result = CommonGetfileS3Function("","",'patientEHR',data+'.xml');
    res.json({"status":"success", "records": data})
  })
}

//Export Medical Record for Patient
function exportMedicalRecords(req,res,next){

  userService.exportMedicalRecords(req.body,function(data){
    console.log("Details DAAAAAAAAAAAAAAAAAAAAAAAAAAAA"+data)
    res.json({"status":"success", "records": data})
  })
}


//Export EHR in Patient side
function getMedicalrecordQuestions(req,res,next){

  userService.getMedicalrecordQuestions(req.body,function(data){
    console.log("Details DAAAAAAAAAAAAAAAAAAAAAAAAAAAA"+data)
    res.json({"status":"success", "records": data})
  })
}


//Fetch All Sensor Data 
function getAllSensor(req, res, next){

  userService.getAllSensor(function(data){
    res.json({"status":"success","records":data})
  })
}
//Fetch Ind Sensor Data 
function getIndSensor(req, res, next){

  userService.getIndSensor(req.body,function(data){
    res.json({"status":"success","records":data})
  })
}
//Update Sensor Details 
function updateSensorDetails(req, res, next) {
  console.log("updateSensorDetails");
  
  userService.updateSensorDetails(req.body,function(data){
    console.log("Details DAAAAAAAAAAAAAAAAAAAAAAAAAAAA"+data)
    res.json({"status":"success","records":data,"message":"Sensor Details Has Been Updated"})
  })
}
