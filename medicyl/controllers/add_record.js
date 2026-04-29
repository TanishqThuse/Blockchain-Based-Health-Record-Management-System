require("dotenv").config();

const fetch = require('node-fetch');
const FormData = require('form-data');
const fs = require('fs');
const express=require("express");
const session=require("express-session");
const bodyParser = require('body-parser');
const app=express();

const Web3=require("web3");
const right_abi=require("../contracts/rights").right_abi;
const right_address=require("../contracts/rights").right_address;

app.use(bodyParser.urlencoded({extended:true}))

const multer=require('multer');
const path = require('path');

const imagesToPdf = require("images-to-pdf")

// Pinata JWT for IPFS uploads
const PINATA_JWT = process.env.PINATA_JWT || "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1c2VySW5mb3JtYXRpb24iOnsiaWQiOiI4NDM5OWU1ZC1mZmQ2LTRjNTUtYWNkOC1iYmE1MTNkMzRlNDEiLCJlbWFpbCI6InRhbmlzaHF0aHVzZTU1NUBnbWFpbC5jb20iLCJlbWFpbF92ZXJpZmllZCI6dHJ1ZSwicGluX3BvbGljeSI6eyJyZWdpb25zIjpbeyJkZXNpcmVkUmVwbGljYXRpb25Db3VudCI6MSwiaWQiOiJGUkExIn0seyJkZXNpcmVkUmVwbGljYXRpb25Db3VudCI6MSwiaWQiOiJOWUMxIn1dLCJ2ZXJzaW9uIjoxfSwibWZhX2VuYWJsZWQiOmZhbHNlLCJzdGF0dXMiOiJBQ1RJVkUifSwiYXV0aGVudGljYXRpb25UeXBlIjoic2NvcGVkS2V5Iiwic2NvcGVkS2V5S2V5IjoiYzcxNDA2NzY4NTQ1NjE0OTU0ZGEiLCJzY29wZWRLZXlTZWNyZXQiOiIxMDI5ZWRlZDJhZDQ0MzBlZTYzNzA0Mzk0YmQyZDA2NWYwMzEyMGQ2ZDA4ZjBkN2IzNjY1NjAwNmU2OGI5Y2RiIiwiZXhwIjoxODA3OTQ3NTY0fQ.MoUgdbcLyowUYkpPIe2y3Cyejv0bhYXrsOLK9StCubI";

var fl_names=[];

var mongoose = require('mongoose');
var Document = require('./document_model.js');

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
    
    
    app.get("/addrecord",(req,res)=>{
        res.render("add_record",{message:null});
    });




    app.post("/addrecord",upload.array("myFiles",12),async (req,res,next)=>{
        const files=req.files;
        if (!files || files.length === 0){
            const error= new Error("Please Choose Files");
            error.httpStstusCode = 400
            return next(error);
        }
        try {
            var fl_string = "";
            files.forEach(element => {
              fl_string=  path.join(__dirname,'..','//uploads//',element['filename']);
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
                console.error('Pinata error:', errText);
                return res.redirect("/dashboard");
            }

            const pinataData = await pinataResponse.json();
            const ipfsHash = pinataData.IpfsHash;
            console.log('Uploaded to Pinata! Hash:', ipfsHash);

            // Save document to MongoDB (including IPFS hash for reliable retrieval)
            var name = req.body.name;
            var username = req.session.username;
            var type = req.body.type;
            var description = req.body.description;
            var date = req.body.date;
            
            const myData = { username, name, type, description, date, ipfsHash };
            var data = Document(myData);
            data.save(function(err){
                if (err) console.log("Error saving document:", err);
                else console.log("Document saved successfully with IPFS hash:", ipfsHash);
            });

            // Record on blockchain
            const web3 = new Web3(process.env.ROPSTEN_INFURA || 'http://127.0.0.1:8545');
            const accounts = await web3.eth.getAccounts();
            const contract = new web3.eth.Contract(right_abi, right_address);
            await contract.methods.AddPolicy(req.session.username, ipfsHash, name, "owner").send({
                from: accounts[0],
                gas: 3000000
            });
            console.log('Policy added to blockchain');

            return res.redirect("/dashboard");
        } catch(err) {
            console.error('addrecord error:', err.message);
            return res.redirect("/dashboard");
        }    
    })

}

async function up(fl_names){
    console.log("in async");
    await imagesToPdf(fl_names, path.join(__dirname,"..","uploads","combined.pdf"));
}


