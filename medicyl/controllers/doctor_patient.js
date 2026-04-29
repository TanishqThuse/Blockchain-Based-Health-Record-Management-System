require("dotenv").config();
var Document = require("./document_model");

module.exports = (app) => {

    // GET — doctor views their patient management page
    app.get("/doctor_patient", (req, res) => {
        res.render("doctor_patient", { message: null, patientDocs: null, searchedUser: null });
    });

    // POST — doctor searches for a patient's records by username
    app.post("/doctor_patient", async (req, res) => {
        const patientUsername = req.body.patient_username;
        try {
            const docs = await Document.find({ username: patientUsername });
            return res.render("doctor_patient", {
                message: null,
                patientDocs: docs,
                searchedUser: patientUsername
            });
        } catch (err) {
            console.error("Doctor patient search error:", err.message);
            return res.render("doctor_patient", {
                message: "Error searching patient records.",
                patientDocs: [],
                searchedUser: patientUsername
            });
        }
    });
}
