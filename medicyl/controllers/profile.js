require("dotenv").config();
var User = require('./user_model');

module.exports = (app) => {

    app.get("/profile", (req, res) => {
        const username = req.session.username || 'DemoPatient';
        User.findOne({ username: username }, function(err, user) {
            const userData = user || null;
            res.render("profile", { message: null, userData: userData, username: username });
        });
    });

    // POST — update profile (just show success, store nothing for demo)
    app.post("/profile", (req, res) => {
        // For demo: just re-render with a success message
        const username = req.session.username || 'DemoPatient';
        User.findOne({ username: username }, function(err, user) {
            res.render("profile", {
                message: "success",
                userData: user || null,
                username: username
            });
        });
    });
}