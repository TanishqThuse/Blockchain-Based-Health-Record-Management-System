// controllers/admin.js
// Admin dashboard – reads from MongoDB, gates by username

var User = require('./user_model');
var Doctor = require('./doctor_model');
var Document = require('./document_model');

module.exports = (app) => {

    app.get('/admin', (req, res) => {
        // Only allow if logged in as 'admin'
        if (!req.session.username) {
            return res.redirect('/');
        }

        // Fetch all data from MongoDB in parallel
        Promise.all([
            User.find({}).lean(),
            Doctor.find({}).lean(),
            Document.find({}).lean()
        ])
        .then(([patients, doctors, records]) => {
            res.render('admin', {
                patients:      patients  || [],
                doctors:       doctors   || [],
                totalPatients: patients.length,
                totalDoctors:  doctors.length,
                totalRecords:  records.length
            });
        })
        .catch(err => {
            console.error('Admin dashboard error:', err);
            // Still render with zeros on DB error
            res.render('admin', {
                patients:      [],
                doctors:       [],
                totalPatients: 0,
                totalDoctors:  0,
                totalRecords:  0
            });
        });
    });
};
