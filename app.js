//require('rootpath')();
const express = require('express');
var multer = require('multer');
var fs = require('fs');
const request = require('request-promise');
var xml2js = require('xml2js');
var DIR = './uploads/';
const app = express();
const cors = require('cors');
var os = require("os");
const bodyParser = require('body-parser');
const jwt = require('./_helpers/jwt');
const errorHandler = require('./_helpers/error-handler');
const userServiceObj = require('./controllers/user.service');
const db = require('./_helpers/db');
const path = require('path');
const puppeteer = require('puppeteer-core');
const Devicetemplogs = db.Devicetemplogs;
const DeviceAHUtemplogs = db.DeviceAHUtemplogs;
const AllDevicetemps = db.AllDevicetemps;
const AllAhuDevicetemps = db.AllAhuDevicetemps;
const Notifmailsettings = db.Notifmailsettings;
const Notifmails = db.Notifmails;
const User = db.User;

//const adminRouter = require('./admin/admin.service');
//var moment = require("moment");
var moment = require('moment-timezone');
const reel = require('node-reel');
var nodemailer = require('nodemailer');


const { S3Client, PutObjectCommand, GetObjectCommand } = require("@aws-sdk/client-s3");
const { SNSClient, PublishCommand } = require("@aws-sdk/client-sns");

const s3Client = new S3Client({
  region: 'us-east-1',
  credentials: {
    accessKeyId: process.env.AWS_ACCESS_KEY_ID,
    secretAccessKey: process.env.AWS_SECRET_ACCESS_KEY,
  }
});

const snsClient = new SNSClient({
  region: 'us-east-1',
  credentials: {
    accessKeyId: process.env.AWS_ACCESS_KEY_ID,
    secretAccessKey: process.env.AWS_SECRET_ACCESS_KEY,
  }
});


NODE_TLS_REJECT_UNAUTHORIZED='0'


app.use(bodyParser.urlencoded({ extended: false }));
app.use(bodyParser.json());
app.use('/public', express.static(path.join(__dirname)));
app.use('/pdfgen', express.static(path.join(__dirname, 'pdfgen')));

app.use(cors());


reel().call(() => {

      
      var result = [];

    Notifmailsettings.find().exec(function(err, data) {
        if (err) throw err;
        console.log("EMA"+data[0].email_status);
        var result = data[0].email_status;
    

      console.log(">>>"+result);

      if(result == 1){

      var filename=moment().unix();
      console.log("filename"+filename);

      // Puppeteer options are passed directly to page.pdf() below

      const condition1 = { "email_status": "0"};


      Devicetemplogs.aggregate([
        {$match:condition1},
        {$sort:{"_id":-1}},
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
            
            if(data.length > 0){

            console.log("findata"+JSON.stringify(data[0]));

            var text = "";
            var sno = 1;
            var temp_avg =0;
            var humi_avg =0;
            
            console.log(JSON.stringify(unit));
            for (i = 0; i < data.length; i++) {
              
              if(data[i].remark == undefined){
                remark = "---";
              }else{
                remark = data[i].remark;
              }
              created_at = data[i].created_at;
              console.log("time"+moment(created_at).format('DD/MM/YYYY HH:mm:ss'))
              var date = moment(created_at).format('DD-MM-YYYY HH:mm:ss')
              // var time = moment(created_at).format('')
              console.log("temprature value"+data[i].device_temp);
              var log_message = data[i].log_message;
              var device_name = data[i].devicedetails[0].device_name;

              var unit = data[i].devicedetails[0].room_id;
                if(unit == 1){
                  unitname = "UNIT III"
                } else if(unit == 2){
                  unitname = "UNIT I"
                }else if(unit == 3){
                  unitname = "QC/Microbiology"
                }
              
              text += '<tr><td style="font-size:10px;">'+date+'</td><td style="font-size:9px;">'+device_name +'- ('+ unitname+')</td><td style="font-size:10px;">'+log_message+'</td><td style="width:fixed;font-size:10px;">'+remark+'</td></tr>';
              sno ++;
            }

              // console.log(temp_avg);
              // var avg = temp_avg / data.length;
              // var avg_humi = (humi_avg / data.length).toFixed(2);

              // console.log("average:",avg);
              // start_date = moment(req.body.start_date).format('DD/MM/YYYY');
              // end_date = moment(req.body.end_date).format('DD/MM/YYYY');
            /*console.log("Report Data");
            console.log(data)
            console.log("deid"+data[0].device_id);
            console.log("Report Data End");*/
            
            pr_date = moment().format('DD/MM/YYYY  HH:mm:ss');

            var result = '<!DOCTYPE html><html><head> <mate charest="utf-8"/> <title>Concerned Form</title> <style>body{font-family: "Times New Roman", serif; margin: 0; padding: 0; font-size: 13px; display: block; page-break-before: always;}span{font-size: 10px;}#wrap{position: absolute; margin-left: auto; margin-right: auto; margin-top: 1px; left: 0; right: 0; padding: 10px; width: 480px; max-width: 480px;}table{table-layout: auto; width: 100%}table, th, td{border: 1px solid; border-collapse: collapse; padding: 0px;}th, td{text-align: center; font-size: 10px;}th{font-size: 10px; font-weight: 600 !important;}hr{margin: 2px: margin-bottom: 5px; border-top: 1px solid}h3{margin: 0px; font-size: medium}h5{margin: 0px;}h6{margin: 0px;}</style></head>'+ '<body> <div id="wrap"> <h2 align="center">GLOCARE PHARMA MANUFACTURING P.L.C</h2> <h6 align="center"><font size="1">2a, 4th Cross St, Ganga Nagar, Trustpuram, Kodambakkam, Chennai, Tamil Nadu 600024. Tel: +251-9-06-06-66-60</font></h6> <hr style="margin-bottom:2px">'+ ' <h5 style="font-size:10px" align="center">Envirnoment Monitoring Validation</h5> <hr> <h6 style="float:left"><font size="1">'+unitname+'</font></h6><br><span style="float:right"> Printed On:'+pr_date+'</span> <br><span style="float:right;padding-right:12em;margin-bottom:4px;">Reported By :</span><table> <tr> <th>Date</th><th>Device Name</th> <th>Log Message</th> <th>Remarks</th> </tr>'+text+'</table>'+' <br><br></div>'+ '</body></html>';

            const fileNamePdf = `pdfgen${filename}.pdf`;
            const filePath = path.join(__dirname, 'pdfgen', fileNamePdf);

            (async () => {
              let chromePath = "/usr/bin/google-chrome"; // Default for Linux
              if (require('os').platform() === 'win32') {
                chromePath = "C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe";
                if (!fs.existsSync(chromePath)) {
                  chromePath = "C:\\Program Files (x86)\\Google\\Chrome\\Application\\chrome.exe";
                }
              }

              try {
                const browser = await puppeteer.launch({
                  executablePath: chromePath,
                  headless: true,
                  args: ["--no-sandbox", "--disable-setuid-sandbox"],
                });

                const page = await browser.newPage();
                await page.setContent(result, { waitUntil: "networkidle0" });

                await page.pdf({
                  path: filePath,
                  format: "A4",
                  printBackground: true,
                  displayHeaderFooter: true,
                  headerTemplate: '<div></div>',
                  footerTemplate: '<div style="font-size:10px; width: 100%; text-align: center;"><span style="padding-left: 6.2em;"><strong>Checked By:</strong></span><span style="padding-right: 18em; float:right;"><strong>Approved By:</strong></span><br><br><span style="color: #444;float:right;margin-right:3%">Pageno: <span class="pageNumber"></span></span></div>',
                  margin: {
                    top: '15mm',
                    bottom: '20mm'
                  }
                });

                await browser.close();

                // Now send the email after PDF is fully generated
                const query = {};
                const update = { "$set": { "email_status": "1" } };
                const options_new = { "multi": true };

                Devicetemplogs.updateMany(query, update, options_new)
                  .then(updateResult => {
                  })
                  .catch(err => console.error(`Failed to update items: ${err}`));

                var attachments = [{ filename: 'Alarm_log_report-'+pr_date+'.pdf', path: filePath, contentType: 'application/pdf' }];

                Notifmails.find({}).exec(function(err, data) {
                  if (err) throw err;

                  for(var i=0;i<data.length;i++) {
                    const mailOptions = {
                      from: 'sensoralert@global-pharma.com',
                      to: data[i].email_id,
                      subject: 'AlramLog',
                      attachments: attachments,
                      html: '<p>Find the Attachments Below<br> </p>'
                    };

                    console.log(mailOptions);

                    Notifmailsettings.find({}).exec(function(err, mailData) {
                      if (err) throw err;
                      var transporter = nodemailer.createTransport({
                        service: 'gmail',
                        auth: {
                          user: mailData[0].email_id,
                          pass: mailData[0].password
                        },
                        tls: {
                          rejectUnauthorized: false
                        }
                      });

                      transporter.sendMail(mailOptions, function (err, info) {
                        if (err) {
                          console.log("Error" + err);
                        } else {
                          console.log("Info" + info);
                        }
                        transporter.close();
                      });
                    });
                  }
                });
              } catch (error) {
                console.error("Cron job PDF generation or email failed:", error);
              }
            })();
          
            } else{
              console.log('NO data');
            }
 
              });    

      } else{
        console.log('error');
      }
      });
    

}).hourly().run()

  //SMS
  CommonSMSFunction = async (req, res) => {
      try {
        const data = await snsClient.send(new PublishCommand(req));
        return data;
      } catch (err) {
        return err;
      }
  }

    //S3 file upload
    CommonS3Function = (req,res,filename,path,extension) => {
      fs.readFile(req, async function (err, data) {
          if (err) { throw err; }
          const params = { 
                ACL: 'public-read',
                ContentType: '.pdf',
                Bucket: 'dev-vidyate', // pass your bucket name
                Key: path+"/"+path+"_"+filename+extension, // file will be saved as testBucket/contacts.csv
                Body: data
          };

          try {
             const result = await s3Client.send(new PutObjectCommand(params));
             console.log(`Successfully uploaded data to ${params.Bucket}/${params.Key}`); 
          } catch (err) {
             console.log(err);
          }
      });
    }

  app.post('/serviceapi/getS3File', async function(req, res, next){
    // download the file via aws s3 here
    var fileKey = req.body.filename;

    var options = {
      Bucket: 'dev-vidyate', 
      Key    : fileKey,
    };

    res.attachment(fileKey);
    try {
      const data = await s3Client.send(new GetObjectCommand(options));
      data.Body.pipe(res);
    } catch (err) {
      next(err);
    }
  });

  //Fileupload
    
  app.get('/serviceapi/test', function (req, res) {
    console.log("TESTTTTTTTTTTTTTTTTTTTTTTT")
    res.end('file catcher example');
  });



  var storage = multer.diskStorage({ //multers disk storage settings
    destination: function (req, file, cb) {
        cb(null, './uploads/')
    },
    filename: function (req, file, cb) {
        var datetimestamp = Date.now();
        //console.log(req);
        cb(null, file.fieldname + '-' + datetimestamp + '.' + file.originalname.split('.')[file.originalname.split('.').length -1])
        
    }
});

var upload = multer({ storage: storage })

  // Import EHR REPORT
  app.post('/serviceapi/importXmlEHR',upload.any(), function (req, res, next) {
    console.log(req.body.patient_id); // Here i getting undefined
    
    
    
    var result = userServiceObj.importXmlEHR(req,res);   

      res.json({"status":"success","records":result})
    
  });
  




//PDF GENERATION DEMO
const logoPath_gen = path.join(__dirname, 'logo.png');
let logoBase64_gen = '';
try {
  logoBase64_gen = 'data:image/png;base64,' + fs.readFileSync(logoPath_gen, 'base64');
} catch (e) {
  console.log('Logo not found:', e);
}

app.post('/serviceapi/pdfGen', async function (req, res) {
  const filename = moment().unix();
  const fileNamePdf = `pdfgen${filename}.pdf`;
  const filePath = path.join(__dirname, 'pdfgen', fileNamePdf);
  const fileUrl = `/pdfgen/${fileNamePdf}`;

  try {
    let qry = {};
    let data = [];
    let user_data = {};
    let result = "";
    const reportType = req.body.report_type;
    const start_date = moment(req.body.start_date).format('DD/MM/YYYY');
    const end_date = moment(req.body.end_date).format('DD/MM/YYYY');
    const pr_date = moment().format('DD/MM/YYYY HH:mm:ss');

    if (reportType === "1" || reportType === "3") {
      qry = {
        device_id: req.body.device_id,
        created_at: {
          $gte: new Date(req.body.start_date + "T00:00:00.000Z"),
          $lte: new Date(req.body.end_date + "T23:59:59.999Z"),
        },
      };
      if (req.body.user_id) {
        user_data = await User.findOne({ _id: req.body.user_id }).exec();
      }
      data = await AllDevicetemps.aggregate([
        { $match: qry },
        {
          $lookup: {
            from: "devicetemps",
            localField: "device_id",
            foreignField: "device_id",
            as: "devicedetails",
          },
        },
      ]);
    } else if (reportType === "2") {
      qry = {
        ahudevice_id: req.body.ahudevice_id,
        created_at: {
          $gte: new Date(req.body.start_date + "T00:00:00.000Z"),
          $lte: new Date(req.body.end_date + "T23:59:59.999Z"),
        },
      };
      if (req.body.user_id) {
        user_data = await User.findOne({ _id: req.body.user_id }).exec();
      }
      data = await AllAhuDevicetemps.aggregate([
        { $match: qry },
        {
          $lookup: {
            from: "ahus",
            localField: "ahudevice_id",
            foreignField: "ahudevice_id",
            as: "devicedetails",
          },
        },
      ]);
    }

    if (!data || data.length === 0 || !data[0].devicedetails || data[0].devicedetails.length === 0) {
      return res.status(404).json({ status: "error", message: "No data found" });
    }

    const unit = data[0].devicedetails[0].room_id;
    let unitname = "N/A";
    if (unit == 1) unitname = "UNIT III";
    else if (unit == 2) unitname = "UNIT I";
    else if (unit == 3) unitname = "QC/Microbiology";

    let text = "";

    for (let i = 0; i < data.length; i++) {
      const d = data[i];
      const date = moment(d.created_at).tz("Africa/Addis_Ababa").format("DD-MM-YYYY HH:mm:ss");
      const device_temp = Number(d.device_temp || 0).toFixed(2);
      const device_humidity = Number(d.device_humidity || 0).toFixed(2);
      const device_pressure = Number(d.device_pressure || 0).toFixed(2);
      const remark = d.remark || "---";

      if (reportType === "1" && req.body.device_id >= 70 && req.body.device_id <= 78) {
        text += `<tr><td>${date}</td><td>${device_temp}</td><td>${remark}</td></tr>`;
      } else if (reportType === "2") {
        text += `<tr><td>${date}</td><td>${device_temp}</td><td>${device_humidity}</td><td>${device_pressure}</td><td>${remark}</td></tr>`;
      } else if (reportType === "3") {
        text += `<tr><td>${date}</td><td>${device_temp}</td><td>${device_humidity}</td><td>${remark}</td></tr>`;
      } else {
        text += `<tr><td>${date}</td><td>${device_temp}</td><td>${device_humidity}</td><td>${device_pressure}</td><td>${remark}</td></tr>`;
      }
    }

    const device = data[0].devicedetails[0];

    result = `
      <!DOCTYPE html>
      <html>
      <head>
        <meta charset="utf-8"/>
        <title>Report</title>
        <style>
          body { font-family: "Times New Roman", serif; font-size: 13px; margin: 0; padding: 0; }
          table, th, td { border: 1px solid black; border-collapse: collapse; font-size: 10px; padding: 2px; }
          table { width: 100%; margin-top: 5px; }
          h3, h5, h6 { margin: 0; text-align: center; }
          .footer { font-size:10px; width:100%; text-align:right; padding:0 1cm; position:fixed; bottom:20px; }
        </style>
      </head>
      <body>
        <div style="padding: 10px; max-width: 480px; margin: auto;">
        <div style="text-align:center; margin-bottom: 10px;">
        <img src="${logoBase64_gen}" style="height: 60px;" />
      </div>
          <h3>GLOCARE PHARMA MANUFACTURING P.L.C</h3>
          <h6><small>2A, 4th Cross St, Ganga Nagar, Trustpuram, Kodambakkam, Chennai, Tamil Nadu 600024<br>Tel: +251-9-06-06-66-60. HP: +251-011-8-22-23-31. P.O.Box : 185230</small></h6>
          <hr/>
          <h5>Environmental Monitoring Validation</h5>
          <hr/>
           
          <div style="text-align: right;">Format Number: GPM-SOP-ENG-AHU-007-00</div>
          <div style="text-align: right;">Sensor Detail: ${device.device_name || "---"}</div>
          <div>Start Date: ${start_date} To Date: ${end_date}</div>
          <div style="text-align: right;">Printed On: ${pr_date}</div>
          <div style="text-align: right;">Reported By: ${(user_data && user_data.name) ? user_data.name : "User"}</div>

          <table>
            <tr><th>Channel Name</th><th>MIN</th><th>MAX</th></tr>
            <tr><td>Temperature</td><td>${device.device_min_temp}</td><td>${device.device_max_temp}</td></tr>
            ${device.device_min_humidity ? `<tr><td>Humidity</td><td>${device.device_min_humidity}</td><td>${device.device_max_humidity}</td></tr>` : ""}
            ${device.device_min_pressure ? `<tr><td>Pressure</td><td>${device.device_min_pressure}</td><td>${device.device_max_pressure}</td></tr>` : ""}
          </table>

          <hr/>
          <table>
            <tr>
              <th>Date</th>
              <th>Temp(deg)</th>
              ${reportType === "2" || reportType === "3" ? "<th>RH(%)</th>" : ""}
              ${reportType === "2" ? "<th>Pressure(Pa)</th>" : ""}
              <th>Remarks</th>
            </tr>
            ${text}
          </table>
        </div>
        <div class="footer">
          <span style="font-size:10px;padding-left: 6.2em;"><strong>Checked By:</strong></span>
          <span style="float:right;"><strong>Approved By:</strong></span>
        </div>
      </body>
      </html>
    `;

//     (async () => {
//   const browser = await puppeteer.launch({
//     // executablePath: 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe', // Make sure this exists
//     executablePath: "/usr/bin/google-chrome",
//     headless: true,
//     args: ["--no-sandbox", "--disable-setuid-sandbox"],
//   });
//   const page = await browser.newPage();
//   await page.goto('https://example.com');
// })();
//     const page = await browser.newPage();
//     await page.setContent(result, { waitUntil: 'networkidle0' });

//     await page.pdf({
//       path: filePath,
//       format: 'A4',
//       printBackground: true,
//       displayHeaderFooter: false
//     });

//     await browser.close();

    let chromePath = "/usr/bin/google-chrome"; // Default for Linux
    if (require('os').platform() === 'win32') {
      chromePath = "C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe";
      if (!fs.existsSync(chromePath)) {
        chromePath = "C:\\Program Files (x86)\\Google\\Chrome\\Application\\chrome.exe";
      }
    }

    const browser = await puppeteer.launch({
      executablePath: chromePath,
      headless: true,
      args: ["--no-sandbox", "--disable-setuid-sandbox"],
    });

const page = await browser.newPage();

await page.setContent(result, { waitUntil: "networkidle0" });

await page.pdf({
  path: filePath,
  format: "A4",
  printBackground: true,
});

await browser.close();

    return res.json({ status: "success", records: fileUrl });

  } catch (err) {
    console.error("Internal Server Error:", err);
    require('fs').appendFileSync('error.log', new Date().toISOString() + ' ' + (err.stack || err.toString()) + '\\n');
    return res.status(500).json({ status: "error", message: "Something went wrong.", error: err.toString() });
  }
});


app.get('/serviceapi/pdfview', function (req, res) {
  const fileName = req.query.filename;
  if (!fileName) {
    return res.status(400).send("Missing filename query parameter");
  }

  const filePath = path.join(__dirname, "pdfgen", fileName);

  fs.access(filePath, fs.constants.F_OK, (err) => {
    if (err) {
      return res.status(404).send("PDF file not found");
    }

    res.contentType("application/pdf");
    fs.createReadStream(filePath).pipe(res);
  });
});


  
// api routes
app.use('/serviceapi/users', require('./controllers/users.controller'));

// global error handler
app.use(errorHandler);

// start server
const port = process.env.NODE_ENV === 'production' ? (process.env.PORT || 80) : 4001  ;
const server = app.listen(port, function () {
    console.log('Server listening on port ' + port);
});

//https.createServer(options,app).listen(4000);
