require("dotenv").config();

var Document = require("./document_model");
const session = require("express-session");
const path = require('path');

module.exports = (app) => {

    // GET /dashboard — load patient's records from MongoDB
    app.get("/dashboard", (req, res) => {
        console.log("Username", req.session.username);

        Document.find({ username: req.session.username }, function (err, docs) {
            console.log(err, docs);
            if (err) {
                console.log("Not found in Document");
                return res.render("dashboard", { DocList: [] });
            } else {
                console.log("SEARCH Document RESULTS");
                console.log(docs);
                return res.render("dashboard", { DocList: docs });
            }
        });
    });


    // POST /dashboard — view a specific document by name
    // Uses MongoDB ipfsHash directly — no blockchain call needed
    app.post("/dashboard", async (req, res) => {
        var docn = req.body.docn;

        try {
            // Look up the document's IPFS hash from MongoDB
            const doc = await Document.findOne({ username: req.session.username, name: docn });

            let ipfshash = "";
            let right = "owner";

            if (doc && doc.ipfsHash) {
                // New records: have IPFS hash stored in MongoDB
                ipfshash = "https://ipfs.io/ipfs/" + doc.ipfsHash;
                console.log("Found IPFS hash from MongoDB:", ipfshash);
            } else if (doc) {
                // Older records: no IPFS hash stored — show placeholder
                console.log("Document found but no IPFS hash — showing placeholder");
                ipfshash = "";
            } else {
                console.log("Document not found in DB for:", docn);
                ipfshash = "";
            }

            return res.render("pdf2", {
                message: "Successful",
                docn: docn,
                ipfshash: ipfshash,
                right: right,
                docType: doc ? doc.type : "Document",
                docDate: doc ? doc.date : "",
                docDescription: doc ? doc.description : ""
            });

        } catch (err) {
            console.error("Dashboard POST error:", err.message);
            return res.render("pdf2", {
                message: "Error loading document",
                docn: docn,
                ipfshash: "",
                right: "",
                docType: "Document",
                docDate: "",
                docDescription: ""
            });
        }
    });

}