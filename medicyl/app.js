// Add libraries here
const express=require("express");
const Web3=require("web3");
const bparser=require("body-parser");
const session=require("express-session");
const mongoose=require('mongoose');
require('dotenv').config();

const crypto = require("crypto");
const secret = "KVNwPVFLdv9HHg9MwEgt";


// Add routes here
const signup=require("./controllers/signups");
const dashboards=require("./controllers/dashboards");
const add_record=require("./controllers/add_record");
const add_doctor=require("./controllers/add_doctor");
const profile=require("./controllers/profile");
const signup_doctor=require("./controllers/signups_doctor");
const upfile=require("./controllers/uploadMultipleFile");
var User = require('./controllers/user_model');
var Doctor = require('./controllers/doctor_model');
var doctor_patient = require('./controllers/doctor_patient');
var doctor_doc = require('./controllers/doctor_doc');
var admin = require('./controllers/admin');
// Contract variables
const acc_abi=require("./contracts/accounts").acc_abi;
const acc_address=require("./contracts/accounts").acc_address;
const right_abi=require("./contracts/rights").right_abi;
const right_address=require("./contracts/rights").right_address;

//Mongo connection
mongoose.connect('mongodb://localhost:27017/medicyl', {useNewUrlParser: true},
function(error){
    if (error){
        console.log("Error in connecting database: ",error);
    }else{
        console.log("Connected to the database");
    }
});


// Start
const app=express();

// Single shared Web3 instance - connects directly to local Ganache
const web3 = new Web3(process.env.ROPSTEN_INFURA || 'http://127.0.0.1:8545');

app.set('view engine','ejs');

app.use(session({
    secret:"secret",
    resave:true,
    saveUninitialized: true,
}));

app.use(express.static('./public'));
app.use(bparser.urlencoded({extended:true}));
app.use(bparser.json());

// Make shared web3 available to route handlers
app.set('web3', web3);

// Landing page
app.get('/', (req, res) => {
    res.render('landing');
});

// Login page
app.get('/login', (req, res) => {
    res.render('index', { message: null });
});


async function handleLogin(req, res) {
    try {
    var username=req.body.username;
    var password=req.body.password;

    //Hash password
    var salt= "sRALdWPM3jqJWqN97WW1";
    var hashpass = crypto.createHmac('sha256',secret).update(password).digest('hex');
    console.log("Hash: ",hashpass);

    // Use shared web3 instance (connected to local Ganache)
    const w3 = app.get('web3');
    const contract=new w3.eth.Contract(acc_abi,acc_address);

    const response_pass= await contract.methods.get_passhash(username).call();
    console.log(response_pass);

    if (!response_pass || response_pass === '') {
        return res.render("index",{message:"User not found. Please sign up first."});
    }

    //Decryption of password
    var mykey1 = crypto.createDecipher('aes-128-cbc', salt);
    var mystr1 = mykey1.update(response_pass, 'hex', 'utf8');
    mystr1 += mykey1.final('utf8');

    console.log("Hashed password after decryption: ",mystr1); 

    if (hashpass.match(mystr1)){
        console.log("Password Verified");

        // Get private key from contract
        const response= await contract.methods.get_secret(username).call();
        console.log("Get Call to contract");

        // Decryption Code for private key 
        var mypkey1 = crypto.createDecipher('aes-128-cbc', salt);
        var mypstr1 = mypkey1.update(response, 'hex', 'utf8');
        mypstr1 += mypkey1.final('utf8');
        mypstr1.toString(16);

        User.findOne({username:username},function(err,users){
            if (err){ console.log("Not found in User"); }
            else if (users != null){
                req.session.usertype=users.usertype;
                req.session.doctorlist=users.doctorlist;
            }
        });
            
        Doctor.findOne({username:username},function(err,doctors){
            if (err){ console.log("Not Found in Doctor"); }
            else if (doctors != null){
                req.session.usertype=doctors.usertype;
            }
        });

        req.session.username=username;
        req.session.secretKey=mypstr1;
        console.log("Session started for:", username);
        
        return res.redirect("/dashboard");

    }else{
        return res.render("index",{message:"Incorrect Password"});
    }
    } catch(err) {
        console.error("Login error:", err.message);
        return res.render("index",{message:"Login failed: " + err.message});
    }
}
app.post("/", handleLogin);
app.post("/login", handleLogin);

app.listen(4000,()=>{
    console.log("listening to PORT 4000");
});

// Register Apps

signup(app);
dashboards(app);
add_record(app);
add_doctor(app);
profile(app);
upfile(app);
signup_doctor(app);
doctor_patient(app);
doctor_doc(app);
admin(app);

// Role-aware shared pages — pass role so the right sidebar renders
function withRole(view) {
  return (req, res) => res.render(view, { role: req.session.usertype || 'patient' });
}
app.get('/hospital_map', withRole('hospital_map'));
app.get('/ai_assistant', withRole('ai_assistant'));
app.get('/appointments', withRole('appointments'));
app.get('/insurance', withRole('insurance'));
app.get('/audit_logs', withRole('audit_logs'));
app.get('/insurance_agent', (req,res) => res.render('insurance_agent'));
app.get('/doctor_demo', (req,res) => res.render('doctor_demo'));

// ======================================================
// DEMO LOGIN BYPASS — Instant role-based login (no blockchain)
// ======================================================
app.get('/demo-login/:role', (req, res) => {
    const role = req.params.role;
    if (role === 'patient') {
        req.session.username = 'TanishqThuse';
        req.session.usertype = 'patient';
        req.session.secretKey = 'demo-key';
        return res.redirect('/dashboard');
    } else if (role === 'doctor') {
        req.session.username = 'DrRajeshSharma';
        req.session.usertype = 'doctor';
        req.session.secretKey = 'demo-key';
        return res.redirect('/doctor_demo');
    } else if (role === 'insurance') {
        req.session.username = 'HDFCAgent';
        req.session.usertype = 'insurance';
        req.session.secretKey = 'demo-key';
        return res.redirect('/insurance_agent');
    }
    res.redirect('/');
});