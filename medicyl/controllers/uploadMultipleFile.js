require("dotenv").config();

const fetch = require('node-fetch');
const FormData = require('form-data');
const fs = require('fs');
const express=require("express");
const bodyParser = require('body-parser');
const app=express();

app.use(bodyParser.urlencoded({extended:true}))

const multer=require('multer');
const path = require('path');

const imagesToPdf = require("images-to-pdf")

// Pinata JWT for IPFS uploads
const PINATA_JWT = process.env.PINATA_JWT || "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1c2VySW5mb3JtYXRpb24iOnsiaWQiOiI4NDM5OWU1ZC1mZmQ2LTRjNTUtYWNkOC1iYmE1MTNkMzRlNDEiLCJlbWFpbCI6InRhbmlzaHF0aHVzZTU1NUBnbWFpbC5jb20iLCJlbWFpbF92ZXJpZmllZCI6dHJ1ZSwicGluX3BvbGljeSI6eyJyZWdpb25zIjpbeyJkZXNpcmVkUmVwbGljYXRpb25Db3VudCI6MSwiaWQiOiJGUkExIn0seyJkZXNpcmVkUmVwbGljYXRpb25Db3VudCI6MSwiaWQiOiJOWUMxIn1dLCJ2ZXJzaW9uIjoxfSwibWZhX2VuYWJsZWQiOmZhbHNlLCJzdGF0dXMiOiJBQ1RJVkUifSwiYXV0aGVudGljYXRpb25UeXBlIjoic2NvcGVkS2V5Iiwic2NvcGVkS2V5S2V5IjoiYzcxNDA2NzY4NTQ1NjE0OTU0ZGEiLCJzY29wZWRLZXlTZWNyZXQiOiIxMDI5ZWRlZDJhZDQ0MzBlZTYzNzA0Mzk0YmQyZDA2NWYwMzEyMGQ2ZDA4ZjBkN2IzNjY1NjAwNmU2OGI5Y2RiIiwiZXhwIjoxODA3OTQ3NTY0fQ.MoUgdbcLyowUYkpPIe2y3Cyejv0bhYXrsOLK9StCubI";

var fl_names=[];




module.exports = (app)=>{

    var storage=multer.diskStorage({
        destination: function(req,file,cb){
            cb(null,'uploads')
        },
        filename: function(req,file,cb){
            fl=file.fieldname+'-'+Date.now()+path.extname(file.originalname)
            cb(null,fl)
        }
    })
    
    var upload = multer({
        storage: storage
    })
    
    
    app.get("/uploadMultipleFile",(req,res)=>{
        res.render("dashboard",{message:null});
    });


    
    // //Getting the uploaded file via hash code.
    // app.get('/getfile', function(req, res) {
        
    //     //This hash is returned hash of addFile router.
    //     const validCID = 'HASH_CODE'
    
    //     ipfs.files.get(validCID, function (err, files) {
    //         files.forEach((file) => {
    //           console.log(file.path)
    //           console.log(file.content.toString('utf8'))
    //         })
    //       })
    
    // })

    app.post("/uploadMultipleFile",upload.array("myFiles",12),async (req,res,next)=>{
        const files=req.files;
        if (!files || files.length === 0){
            const error= new Error("Please Choose Files");
            error.httpStstusCode = 400
            return next(error);
        }
        try {
            var fl_string = "";
            files.forEach(element => {
              fl_string = path.join(__dirname,'..','//uploads//',element['filename']);
              fl_names.push(fl_string);
            });
            
            await up(fl_names);
            fl_names = []; // reset for next upload
            
            fl_string = path.join(__dirname,'..','//uploads//combined.pdf');
            let testBuffer = fs.readFileSync(fl_string);

            // Upload to IPFS via Pinata
            const formData = new FormData();
            formData.append('file', testBuffer, { filename: 'combined.pdf', contentType: 'application/pdf' });
            
            const pinataResponse = await fetch('https://api.pinata.cloud/pinning/pinFileToIPFS', {
                method: 'POST',
                headers: { 'Authorization': 'Bearer ' + PINATA_JWT, ...formData.getHeaders() },
                body: formData
            });

            if (!pinataResponse.ok) {
                const errText = await pinataResponse.text();
                console.error('Pinata upload error:', errText);
            } else {
                const pinataData = await pinataResponse.json();
                console.log('Uploaded to Pinata! Hash:', pinataData.IpfsHash);
            }

            return res.redirect("/dashboard");
        } catch(err) {
            console.error('uploadMultipleFile error:', err.message);
            return res.redirect("/dashboard");
        }
    })

}



async function up(fl_names){
    console.log("in async");
    await imagesToPdf(fl_names, path.join(__dirname,"..","uploads","combined.pdf"));
}

// fs.mkdirSync(path.join(__dirname,'..','downloads','username'));
// await imagesToPdf(fl_names, path.join(__dirname,"..","downloads","username","combined.pdf"));
    
// fs.rmdirSync(path.join(__dirname,'..','uploads','username'));